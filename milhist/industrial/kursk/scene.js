(() => {
  "use strict";

  const orel = [484,83], ponyri = [529,188], kursk = [507,290], oboyan = [526,379];
  const prokhorovka = [610,411], belgorod = [578,485], kharkov = [517,593];
  const rylsk = [234,317], sumy = [244,444], olkhovatka = [483,196];
  const front = [[303,-5],[413,22],[489,21],[579,47],[633,64],[675,99],[673,126],
    [616,155],[542,156],[484,164],[411,171],[357,194],[291,181],[241,196],
    [172,205],[121,243],[115,304],[149,344],[196,364],[257,361],[303,386],
    [344,409],[415,421],[458,438],[505,436],[538,448],[575,456],[597,488],
    [629,501],[657,550],[743,561],[822,598],[865,668]];
  const northBelt = [[337,211],[408,187],[469,181],[507,186],[552,176],[610,173],[677,151]];
  const southBelt = [[387,399],[441,409],[482,416],[530,424],[569,433],[592,445],[625,473],[678,510]];
  const north = [[475,119],[497,149],[516,172],ponyri];
  const south = [[504,484],[499,446],[511,425],[521,400]];
  const corps = [[554,468],[543,445],[554,429],[581,421]];
  const reserve = [[818,345],[735,365],[666,390],prokhorovka];

  window.battle = Industrial.scene({
    folder: "kursk",
    phases: [["Citadel",0],["Prokhorovka",4],["Counterattacks",7]],
    eventHints: {0: "Dawn", 1: "Morning", 2: "Ponyri", 3: "Oboyan", 5: "Tank battle", 6: "Orel"},
    views: ["Follow action","Whole map","Northern front","Southern front","Prokhorovka","Kharkov"],
    cameras: [[0,0,1000,660],[281,1,478,315],[324,255,548,362],[441,310,348,230],[236,309,530,350]],
    follow: [0,0,1,2,2,3,1,0,4,0,4],
    key: [["Soviets","#b02f23"],["Germany","#165c99"],["July front","#fff3d2"]],
    events: [
      ["5 Jul", "5 July 1943 · dawn", "A bulge in the line", "Soviet territory around Kursk juts west into the German lines. Operation Citadel aims to cut off this salient with two converging attacks. The Soviets have dug several belts of defenses.", "Kursk anchors the rail network"],
      ["5 Jul", "5 July · morning", "Two attacks", "The German Ninth Army attacks south from the Orel sector. The Fourth Panzer Army drives north near Belgorod. Soviet minefields and gun positions slow both advances.", "The attacks are still far apart"],
      ["6–10 Jul", "6–10 July", "The railway at Ponyri", "German troops fight through Ponyri beside the railway to Kursk. To the west, Soviet defenses on the high ground near Olkhovatka also hold. The Ninth Army cannot break through.", "The northern attack stalls"],
      ["6–9 Jul", "6–9 July", "The road to Oboyan", "On the southern front the German Fourth Panzer Army pushes past the first defenses. The Soviet 1st Tank Army blocks the road to Oboyan. German armor farther east advances toward Prokhorovka.", "A second route beside the railway"],
      ["10–11 Jul", "10–11 July", "Reserves from the east", "The Soviet 5th Guards Tank Army arrives near Prokhorovka after a long march. German tanks close in along a narrow strip of ground between the Psel River and the railway.", "Tanks assemble behind the front"],
      ["12 Jul", "12 July · Prokhorovka", "Across the open ground", "The 5th Guards Tank Army attacks southwest from Prokhorovka. German fire takes a heavy toll on the advancing tanks. Neither side gets the breakthrough it wants.", "The line holds near the station"],
      ["12 Jul", "12 July · Orel", "Operation Kutuzov", "Far to the north, Soviet troops attack the German salient around Orel from the north and east. German commanders now need reserves to defend the ground behind the Ninth Army.", "The threat shifts to Orel"],
      ["Mid-Jul", "Mid-July", "Citadel ends", "The two German drives have failed to meet. Soviet attacks spread along the northern front as German troops give up their gains in the south.", "The Red Army takes the initiative"],
      ["3 Aug", "3 August", "Operation Rumyantsev", "Soviet infantry break into the defenses northwest of Belgorod. The 1st Tank Army and 5th Guards Tank Army pass through the gap and turn south toward the roads west of Kharkov.", "The southern offensive begins"],
      ["5 Aug", "5 August", "Two cities in one day", "Soviet forces retake Orel in the north and Belgorod in the south. The two German launch points for Operation Citadel have changed hands.", "Orel and Belgorod recaptured"],
      ["23 Aug", "23 August 1943", "The fight for Kharkov", "German counterattacks west of Kharkov slow the Soviet tanks. After heavy fighting, the Germans withdraw from the city. Soviet troops enter Kharkov on 23 August.", "The summer battle ends"]
    ],
    units: {
      su13: ["13 A","Soviet 13th Army, Central Front",2,"red","army"],
      su6: ["6 Gds","Soviet 6th Guards Army, Voronezh Front",1,"red","army"],
      su1: ["1 Tk","Soviet 1st Tank Army",3,"red","tank"],
      su5: ["5 G Tk","Soviet 5th Guards Tank Army",5,"red","tank"],
      su11: ["11 Gds","Soviet 11th Guards Army, Western Front",6,"red","army"],
      su3: ["3 A","Soviet 3rd Army, Bryansk Front",6,"red","army"],
      de9: ["9 A","German Ninth Army",2,"blue","army"],
      de4: ["4 Pz","German Fourth Panzer Army",3,"blue","tank"],
      de2: ["II Pz","German II SS Panzer Corps, Fourth Panzer Army",5,"blue","tank"]
    },
    terrain({river, hill, wood, road, rail, town, trench}) {
      hill(olkhovatka,49,20,-8);
      hill([397,232],86,32,22);
      hill([602,381],59,16,21);
      hill([483,395],41,17,-16);
      hill([660,543],69,28,8);
      hill([522,139],48,19,-16);
      for (const [x,y,r] of [[257,88,50],[401,59,32],[626,76,36],[589,204,18],
        [218,212,21],[285,288,26],[416,303,22],[494,355,17],[731,392,23],
        [448,443,24],[534,501,14],[358,518,33],[557,632,18],[881,226,52]]) {
        wood([x,y],r,r*.55,-31);
      }
      // Oka, Svapa, Seim, Psel and Donets.
      river([[506,161],[466,135],orel,[543,68],[578,31],[645,-5]],6);
      river([[472,220],[422,218],[365,236],[315,232],[296,248],[269,260],[274,298],[254,313]],4);
      river([[809,360],[730,316],[649,311],[603,322],[551,296],[507,299],[449,310],
        [400,305],[355,313],[322,304],[267,311],rylsk,[197,348],[148,367],[74,362],[-5,389]],7);
      river([[642,394],[610,397],[571,412],[544,391],oboyan,[486,382],[428,367],
        [375,378],[353,399],[309,410],sumy,[197,465],[165,498],[108,507],[-10,562]],6);
      river([[666,419],[623,438],[608,467],belgorod,[635,507],[642,554],[620,586],[661,622],[722,638],[758,668]],6);
      road([[367,-6],orel,[445,141],[433,193],[435,242],kursk,oboyan,[514,430],belgorod,kharkov,[502,674]]);
      road([[-6,268],rylsk,[367,304],kursk,[676,272],[851,289],[1008,271]]);
      road([[121,243],rylsk,sumy,[321,507],[371,544],kharkov,[651,609],[786,589],[1014,627]]);
      road([[684,39],orel,[511,162],ponyri,[562,233],kursk],2.5);
      road([oboyan,prokhorovka,[669,442],[731,488],belgorod],2.5);
      rail([[-4,21],[182,34],[358,82],orel,[498,147],ponyri,[523,249],kursk,
        [555,332],prokhorovka,[604,450],belgorod,[559,527],kharkov,[448,667]]);
      rail([[83,225],[244,265],[335,318],kursk,[584,282],[739,291],[913,242],[1011,242]]);
      rail([sumy,[386,512],[480,526],kharkov,[601,604],[711,631],[1008,660]]);
      for (const d of [0,19,40]) {
        trench(northBelt.map(([x,y]) => [x+d*.28,y+d]),"#754d38");
        trench(southBelt.map(([x,y]) => [x+d*.33,y-d]),"#754d38");
      }
      for (const p of [orel,kursk,belgorod,kharkov,sumy]) town(p,16);
      for (const p of [ponyri,olkhovatka,oboyan,prokhorovka,rylsk,[435,242],[335,318],[386,512]]) town(p,9);
    },
    draw({i, f, u, still, area, line, dot, arrow, burst, note, move, unit, label, blue, red, gold, blend, ramp, ease}) {
      const ink = "#403829", cream = "#fff3d2";
      line(front,cream,4.2);
      line(front,ink,2.4,[7,5]);
      function thrust(path,color,p) {
        line(path,color+"a0",2,[5,4]);
        arrow(path,color,p,.96,5);
      }
      if (i === 0) {
        // Project the two planned attacks from their start lines.
        for (const [id,path,dy] of [["de9",north,-39],["de4",south,41]]) {
          const start = path[1], target = blend(start,kursk,.83*f);
          line([start,target],cream,6);
          line([start,target],blue,4,[8,6]);
          arrow([blend(start,target,.78),target],blue,1,.86);
          unit(id,start,[0,dy]);
        }
        label("Planned attack",[447,270],[-67,2]);
        unit("su13",[543,202],[38,10]);
        unit("su6",[516,413],[65,11]);
      } else if (i === 1) {
        move("de9",north,f*.7,[-47,-14]);
        move("de4",south,f*.52,[-42,22]);
        move("de2",corps,f*.46,[49,23]);
        unit("su13",[522,203],[56,7]);
        unit("su6",[513,418],[-47,-17]);
        burst([519,174]);
        burst([532,440]);
      } else if (i === 2) {
        move("de9",north,.7+.3*f,[41,-25]);
        thrust([[456,131],[457,169],olkhovatka],blue,f);
        unit("su13",[512,204],[38,35]);
        burst(ponyri);
        burst(olkhovatka);
        label("Olkhovatka",olkhovatka,[-66,12]);
      } else if (i < 6) {
        move("de4",south,i === 3 ? .52+.48*f : 1,[-45,16]);
        move("de2",corps,i === 3 ? .46+.32*f : i === 4 ? .78+.22*f : 1,[-18,43]);
        unit("su1",[517,389],[-50,-17]);
        if (i === 3) {
          unit("su6",[479,409],[-46,23]);
          burst([521,400]);
        } else if (i === 4) {
          move("su5",reserve,f,[38,-29]);
          burst([573,423]);
        } else {
          move("su5",[prokhorovka,[592,418]],f,[55,-28]);
          // Small tank silhouettes converge between the Psel and the rail line.
          for (let j = 0; j < 6; j++) {
            const side = j < 3 ? 1 : -1;
            const p = ease(ramp(u,(j%3)*.09,.84));
            const x = 588 - side*(22-17*p), y = 412+7*(j%3)+side*2;
            const color = side > 0 ? blue : red;
            area([[x-4,y-2],[x+4,y-2],[x+4,y+2],[x-4,y+2]],color,cream,1.1);
            dot([x,y],2,cream);
            line([[x,y],[x+7*side,y]],ink,1.8);
          }
          if (f > .34 || still) {
            burst([588,416],.8);
            burst([583,427],.6);
          }
        }
        note("Psel",[577,399]);
      } else if (i === 6 || i === 7) {
        const p = i === 6 ? f*.58 : .58+.27*f;
        move("su11",[[375,12],[359,56],[337,87]],p,[43,3]);
        move("su3",[[696,99],[617,92],[535,83]],p,[12,-42]);
        if (i === 6) {
          unit("de9",ponyri,[-39,-27]);
          burst([632,89]);
          burst([367,33]);
        } else {
          move("de9",[ponyri,[481,153],[429,132]],f,[-43,2]);
          thrust([[546,206],[556,157],[526,118]],red,f);
          move("de4",[south.at(-1),[506,437],[480,472]],f,[-36,22]);
          thrust([[559,405],[541,446]],red,f);
        }
      } else if (i === 8) {
        move("su1",[[491,413],[476,455],[442,501]],f,[-47,0]);
        move("su5",[[529,419],[520,459],[497,503]],f,[45,-8]);
        thrust([[668,463],[596,480]],red,f);
        burst([500,452]);
        unit("de4",[433,478],[-42,18]);
      } else if (i === 9) {
        move("su3",[[566,86],orel],f,[27,-40]);
        thrust([[469,176],[458,120],orel],red,f);
        thrust([[645,466],belgorod],red,f);
        thrust([[563,421],[556,459],belgorod],red,f);
        move("su5",[[497,503],[461,528]],f,[-44,3]);
        for (const p of [orel,belgorod]) dot(p,8+8*f,"#b02f2328",red,2);
      } else {
        move("su5",[[463,524],[447,566],[459,601]],f,[-48,6]);
        thrust([belgorod,[563,541],kharkov],red,f);
        thrust([[653,546],[603,570],kharkov],red,f);
        thrust([[502,604],[455,630],[389,643]],blue,f);
        burst([445,557]);
      }
      label("Kursk",kursk,[38,-8],i < 3 ? gold : ink);
      label("Orel",orel,[-38,6],i === 9 ? gold : ink);
      label("Belgorod",belgorod,[53,9],i === 9 ? gold : ink);
      if (i < 6) {
        label("Ponyri",ponyri,[48,5],i === 2 ? gold : ink);
        label("Prokhorovka",prokhorovka,[53,12],i === 5 ? gold : ink);
        label("Oboyan",oboyan,[-48,-7]);
      }
      if (i >= 7) label("Kharkov",kharkov,[52,15],i === 10 ? gold : ink);
      note("Seim",[368,299]);
      note("Rylsk",rylsk);
      note("Sumy",sumy);
      if (i !== 5) note("Donets",[636,518]);
    }
  });
})();
