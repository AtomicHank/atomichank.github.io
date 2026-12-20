(() => {
  const koenigsberg = [466,80], insterburg = [783,106], gumbinnen = [878,120];
  const eylau = [237,450], tannenberg = [373,482], usdau = [369,534];
  const hohenstein = [410,456], allenstein = [459,388], bischofsburg = [574,362];
  const ortelsburg = [583,461], willenberg = [574,515], neidenburg = [444,528];
  const railway = [insterburg,[687,112],[612,93],koenigsberg,[430,129],[348,201],
    [277,219],[195,262],[105,302],[159,357],[172,397],eylau];

  window.battle = Industrial.scene({
    folder: "tannenberg",
    eventHints: {4: "Morning", 5: "Afternoon", 6: "Morning", 7: "Evening"},
    phases: [["East Prussia",0],["The flanks",3],["Encirclement",6]],
    views: ["Follow action","Whole map","Southern front","Usdau","The pocket"],
    cameras: [[0,0,1000,660],[172,209,650,429],[204,337,440,290],[301,320,405,267]],
    follow: [0,0,1,1,2,3,3,3,3,3],
    key: [["Russia","#165c99"],["Germany","#b02f23"],["Rail lift","#ffbe47"]],
    events: [
      ["20 Aug","20 August 1914","Two Russian armies","Rennenkampf’s First Army checks the Germans at Gumbinnen. Far to the south, Samsonov’s Second Army approaches the frontier. The Masurian Lakes separate the two Russian advances.","First Army · Gumbinnen"],
      ["21–25 Aug","21–25 August","A corps travels by rail","The German Eighth Army turns against Samsonov. Trains carry François’s I Corps around the north of East Prussia to Deutsch Eylau. Two more corps march southwest past the lakes.","German I Corps · rail transfer"],
      ["25 Aug","25 August","Orders in the clear","German listeners pick up Russian orders sent by radio. First Army is still far away. As Samsonov advances, German XX Corps gives ground in the center and buys time for the flanks.","Second Army · exposed wings"],
      ["26 Aug","26 August","The right gives way","At Bischofsburg, German XVII Corps and I Reserve Corps hit the Russian VI Corps. It falls back toward Ortelsburg, leaving the way open behind the Russian center.","Eastern flank · Bischofsburg"],
      ["27 Aug","27 August · morning","The guns at Usdau","On Samsonov’s left, François has waited for his artillery to arrive. After a bombardment his corps takes Usdau. The Russian I Corps retreats south toward Soldau.","Western flank · Usdau"],
      ["27 Aug","27 August · afternoon","Into Allenstein","The Russian XIII Corps reaches Allenstein. To the southwest, XV Corps presses the Germans near Hohenstein. Both Russian wings have already fallen back.","Russian center · still advancing"],
      ["28 Aug","28 August · morning","The turn south","Samsonov turns XIII Corps back toward the fighting around Hohenstein. German I Reserve Corps moves in behind it. To the east, XVII Corps pushes south.","Allenstein · retreat route"],
      ["28 Aug","28 August · evening","Neidenburg is cut off","Instead of sending his whole corps north into the central fight, François drives east. His troops reach Neidenburg, astride the road that brought Samsonov’s men north.","Southern road · blocked"],
      ["29 Aug","29 August","The exits close","As the Russians try to withdraw through the woods, German columns converge near Willenberg. Soldiers heading south find German troops across their path.","XIII and XV Corps · trapped"],
      ["30 Aug","30 August 1914","The pocket breaks up","Isolated groups try to escape, but much of the Russian center surrenders. The German Eighth Army can now turn back toward Rennenkampf’s First Army.","Second Army · center lost"]
    ],
    units: {
      first: ["1st","Russian First Army, Paul von Rennenkampf",0,"blue","army"],
      ri: ["I","Russian I Corps, Second Army",4,"blue","infantry"],
      vi: ["VI","Russian VI Corps, Second Army",3,"blue","infantry"],
      xiii: ["XIII","Russian XIII Corps, Second Army",5,"blue","infantry"],
      xv: ["XV","Russian XV Corps, Second Army",2,"blue","infantry"],
      gi: ["I","German I Corps, Hermann von François",1,"red","infantry"],
      reserve: ["I Res.","German I Reserve Corps, Otto von Below",3,"red","infantry"],
      xvii: ["XVII","German XVII Corps, August von Mackensen",3,"red","infantry"],
      xx: ["XX","German XX Corps, Friedrich von Scholtz",2,"red","infantry"]
    },
    terrain({sea, lake, hill, road, river, rail, town, wood, line}) {
      hill([638,290],146,54,-30);
      hill([332,459],73,29,19);
      hill([920,270],112,62,35);
      wood([493,473],75,47,-20);
      wood([559,487],70,32,26);
      wood([380,404],35,65,-46);
      wood([266,350],87,34,-74);
      wood([616,186],99,34,22);
      wood([832,286],58,28,-29);
      wood([729,476],101,44,-19);
      wood([922,174],43,31);
      river([[41,663],[75,549],[57,501],[104,448],[66,375],[85,335],[64,204]],10);
      river([[935,100],gumbinnen,insterburg,[671,93],[585,82],koenigsberg,[409,102]],5);
      river([[443,488],allenstein,[441,347],[492,325],[501,238],[574,206],[598,84]],4);
      sea([[-6,-6],[385,-6],[330,19],[347,62],[370,100],[279,168],[161,235],
        [95,215],[39,199],[-6,178]]);
      lake([[391,92],[444,99],[394,123],[359,161],[335,164],[248,212],[206,220],
        [167,248],[176,226],[244,194],[285,172],[362,124]]);
      // The main lake chain separates the Russian armies. Smaller lakes
      // constrict the routes south of Allenstein.
      for (const [x,y,rx,ry] of [[710,263,17,34],[729,294,26,10],[743,319,12,21],
        [719,348,11,31],[718,392,17,27],[751,408,40,22],[764,449,21,9],
        [785,470,8,18],[638,365,5,22],[514,370,4,19],[547,349,9,14],
        [385,415,9,18],[390,435,7,9],[427,423,4,16],[486,441,5,12],
        [463,463,7,9],[516,463,5,10],[332,475,4,16],[307,389,7,15],[221,426,6,25]]) {
        lake([[x-rx,y-ry*.8],[x-rx*.3,y-ry],[x+rx*.42,y-ry*.27],[x+rx,y-ry*.18],
          [x+rx*.68,y+ry],[x-rx*.24,y+ry*.61],[x-rx*.2,y+ry*.19],[x-rx*.76,y+ry*.34]]);
      }
      road([eylau,[306,503],usdau,neidenburg,willenberg,ortelsburg,bischofsburg,[610,277],insterburg],3);
      road([usdau,tannenberg,hohenstein,allenstein,bischofsburg,[684,338]],3);
      road([hohenstein,[424,479],neidenburg,[467,608]],3);
      road([allenstein,[523,424],ortelsburg,[610,571]],3);
      rail(railway);
      rail([insterburg,gumbinnen,[1000,128]]);
      rail([eylau,[334,414],allenstein,[531,372],bischofsburg]);
      rail([[384,568],neidenburg,[450,489],hohenstein,allenstein]);
      const frontier = [[188,660],[257,565],[310,553],[375,593],[415,588],[481,560],
        [563,548],[769,498],[886,448],[951,353],[968,225],[985,204],[966,85],[986,0]];
      line(frontier,"#fff3d5",4);
      line(frontier,"#523d33",2,[8,5]);
      for (const p of [koenigsberg,insterburg,gumbinnen,eylau,allenstein,[195,262],[105,302]]) town(p,13);
      for (const p of [tannenberg,usdau,hohenstein,bischofsburg,ortelsburg,willenberg,neidenburg,[384,568]]) town(p,7);
    },
    draw({i, f, t, still, unit, move, arrow, dot, note, label, area, line, burst, ease, ramp, red, gold}) {
      const ivory = "#fff2cd";
      // Each path starts where the previous event left this corps.
      function march(id, start, legs, offset, alpha = 1) {
        let p = start;
        for (const [event, ...waypoints] of legs) {
          if (event === i) return move(id,[p,...waypoints],f,offset,alpha);
          if (event > i) break;
          p = waypoints.at(-1);
        }
        unit(id,p,offset,alpha);
      }
      if (i < 2) {
        line(railway,"#452d19",6);
        line(railway,gold,3.4,[8,3]);
      }
      if (i === 1) {
        const engine = arrow(railway,red,f,.95,4);
        unit("gi",engine,[0,-46]);
        dot(engine,6,gold,"#302920",2);
      } else {
        march("gi",i ? eylau : insterburg,[
          [2,[272,488],[332,522]],[4,usdau],[7,[409,530],neidenburg],[8,[514,522],[559,516]]
        ],[-12,45]);
      }
      if (i === 2) {
        for (let n = 0; n < 3; n++) {
          const wave = ((still ? .15 : t*.32) + n/3) % 1;
          dot(neidenburg,8+wave*59,null,"rgba(23,61,94," + (1-wave) + ")",2.6);
        }
        dot(neidenburg,5,gold,"#332818",2);
      }
      const trapped = [[397,455],[447,417],[523,436],[562,489],[555,514],[445,522],[390,489]];
      if (i >= 8) {
        const opacity = i === 8 ? ease(ramp(f,.4,1)) : 1;
        area(trapped,"rgba(45,94,149," + opacity*.27 + ")","rgba(98,30,23," + opacity + ")",3,[7,4]);
      }
      march("first",[982,121],[[0,gumbinnen],[1,[813,141]],[2,[740,149]]],[27,-40]);
      march("xx",[403,484],[[2,[375,467]],[5,[380,449]],[6,[401,447]],[9,[430,468]]],[-42,-20]);
      march("xvii",[834,184],[
        [1,[708,221],[628,300]],[3,bischofsburg],[6,[549,414],[561,459]],[8,[576,490],willenberg]
      ],[36,-21]);
      march("reserve",[757,158],[
        [1,[609,228],[528,307]],[3,[550,360]],[6,allenstein],[8,[459,420]],[9,[488,455]]
      ],[-15,-44]);
      march("ri",[351,632],[[1,[384,568],usdau],[4,[384,568]],[6,[414,613]]],[-36,23]);
      march("vi",[614,587],[[1,ortelsburg],[2,bischofsburg],[3,ortelsburg],[4,[623,535]]],[42,14]);
      const survivors = i === 9 ? 1-f : 1;
      march("xv",[445,616],[
        [1,neidenburg,[418,500]],[2,[394,483]],[5,hohenstein],[8,[453,491]],[9,[458,511]]
      ],[0,43],survivors);
      if (i >= 2) march("xiii",[529,461],[
        [2,[488,415]],[5,allenstein],[6,[430,450]],[8,[494,482]],[9,[518,503]]
      ],[38,18],survivors);
      if (i === 0) burst(gumbinnen);
      if (i === 3) burst(bischofsburg);
      if (i === 4) burst(usdau);
      if (i === 5 || i === 6) burst(hohenstein);
      if (i === 9) label("Russian center",[479,477],[0,0],gold);
      if (i < 2) {
        label("Gumbinnen",gumbinnen,[0,29]);
        label("Insterburg",insterburg,[0,-20]);
        label("Königsberg",koenigsberg,[0,-24]);
        label("Deutsch Eylau",eylau,[-47,-23]);
        note("Second Army",[529,584]);
      }
      if (i >= 2 && i <= 4) {
        label("Usdau",usdau,[-38,-21]);
        label("Bischofsburg",bischofsburg,[31,-29]);
        if (i === 4) label("Soldau",[384,568],[45,0]);
        else label("Ortelsburg",ortelsburg,[58,8]);
      }
      if (i >= 5) label("Hohenstein",hohenstein,[-59,12]);
      if (i >= 7) label("Willenberg",willenberg,[47,13]);
      label("Neidenburg",neidenburg,[5,23],i === 7 ? gold : undefined);
      label("Allenstein",allenstein,[-45,-19]);
      dot(tannenberg,3.8,ivory,"#473526",1.5);
      if (i >= 2) label("Tannenberg",tannenberg,[-60,10]);
      note("Baltic Sea",[165,111]);
      note("EAST PRUSSIA",[412,274]);
      note("Masurian Lakes",[809,368]);
      note("RUSSIAN EMPIRE",[741,567]);
    }
  });
})();
