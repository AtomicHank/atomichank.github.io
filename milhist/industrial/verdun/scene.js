(() => {
  const verdun = [601,526], caures = [627,133], hill304 = [164,306], mort = [299,296];
  const douaumont = [729,339], vaux = [831,389], souville = [708,442], fleury = [683,402];
  const froideterre = [618,388], louvemont = [635,265], bezonvaux = [815,277];
  const supply = [[303,670],[344,605],[422,594],[471,568],[515,573],verdun];
  const opening = [[0,158],[119,145],[207,173],[269,146],[332,169],[420,136],[498,141],
    [565,152],caures,[719,119],[798,163],[892,241],[923,376],[990,460]];

  window.battle = Industrial.scene({
    folder: "verdun",
    phases: [["First blows",0],["Both banks",3],["Last ridge",6],["The return",9]],
    views: ["Follow action","Whole map","West bank","East bank","The forts"],
    cameras: [[0,0,1000,660],[0,43,628,415],[275,0,725,479],[447,172,543,358]],
    follow: [0,2,0,1,0,3,3,3,3,3,3,0],
    key: [["France","#165c99"],["Germany","#b02f23"],["Supply","#ffbe47"]],
    events: [
      ["21 Feb","21 February 1916","The woods under fire","At 7:15 a.m. the German Fifth Army opens fire. Shells smash trenches and splinter the trees on the east bank of the Meuse. Driant’s chasseurs hold out in the Bois des Caures.","Opening barrage · east bank"],
      ["25 Feb","25 February","Into Douaumont","German infantry break through the woods. Men of the 24th Regiment find a way into Fort Douaumont. Its tiny garrison is caught by surprise, and the Germans take the fort.","Douaumont · German control"],
      ["26 Feb","26 February","The road to Verdun","Pétain takes charge of the defense. Trucks bring fresh troops and ammunition from Bar-le-Duc. The French Second Army can now replace exhausted units along the front.","Voie Sacrée · supply traffic"],
      ["6 Mar","6 March","Across the Meuse","French guns west of the river fire into the side of the German advance. The Fifth Army attacks on the west bank too, aiming for the heights of Le Mort-Homme.","West bank · Le Mort-Homme"],
      ["Mar–May","March–May","The two heights","Fighting spreads west from Le Mort-Homme. German heavy guns hammer Hill 304. After weeks of attacks the Germans gain the high ground, but the French line holds farther south.","Western heights · Hill 304"],
      ["2–7 Jun","2–7 June","No water at Vaux","German troops reach the roof of Fort Vaux. The defenders block the underground passages and hold for days. With their water gone, Major Raynal’s men surrender on 7 June.","Fort Vaux · siege"],
      ["23 Jun","23 June","At Fleury","The German Alpine Corps joins an assault toward Verdun. German troops enter Fleury but fail to take the Froideterre defenses. One last ridge separates them from the city.","Fleury · village contested"],
      ["11–12 Jul","11–12 July","Souville holds","A few German soldiers reach the roof of Fort Souville. French troops drive them off. The last big German attempt to take Verdun has failed.","Fort Souville · French control"],
      ["18 Aug","18 August","Back through the ruins","Fleury has changed hands repeatedly. French infantry finally secure the ruins. From here, the French can prepare to attack north toward the forts.","Fleury · French control"],
      ["24 Oct","24 October","Douaumont regained","After days of shelling, French infantry follow a moving wall of artillery fire. Troops of the Colonial Infantry Regiment of Morocco reach Fort Douaumont in the fog.","Douaumont · French control"],
      ["2–3 Nov","2–3 November","An empty fort","The Germans evacuate Fort Vaux. French troops learn of the withdrawal from a radio message and enter the fort during the night.","Vaux · French control"],
      ["15–18 Dec","15–18 December","Beyond the forts","The French take Louvemont and Bezonvaux, pushing the line beyond both forts. Across the river, the Germans still hold the heights that cost so much in the spring.","December offensive · east bank"]
    ],
    units: {
      second: ["2nd","French Second Army",2,"blue","army"],
      chasseurs: ["56/59","French 56th and 59th Chasseur Battalions, Émile Driant",0,"blue","infantry"],
      vaux: ["Vaux","French garrison of Fort Vaux, Sylvain Raynal",5,"blue","fort"],
      souville: ["Souville","French defenders of Fort Souville",7,"blue","fort"],
      ricm: ["RICM","French Colonial Infantry Regiment of Morocco",9,"blue","infantry"],
      fifth: ["5th","German Fifth Army",0,"red","army"],
      ir24: ["IR 24","German 24th Infantry Regiment",1,"red","infantry"],
      div50: ["50th","German 50th Infantry Division",5,"red","infantry"],
      alps: ["Alps","German Alpine Corps (Alpenkorps)",6,"red","infantry"]
    },
    terrain({hill, wood, river, road, rail, trench, fort, town}) {
      hill(hill304,109,64,-10);
      hill(mort,66,98,26);
      hill([341,476],170,69,16);
      hill([726,300],111,77,-44);
      hill([663,408],127,47,22);
      hill([851,366],82,48,47);
      wood([66,211],104,38,-29);
      wood([332,221],45,33,13);
      wood([157,511],85,59,27);
      wood(caures,55,72,13);
      wood([525,130],49,61,-38);
      wood([736,113],38,56,26);
      wood([810,198],64,48,31);
      wood([624,318],42,60,13);
      wood([778,392],53,31,49);
      wood([869,453],71,39,-29);
      wood([776,570],100,57,-9);
      river([[338,-4],[345,47],[386,89],[394,126],[423,162],[410,195],[441,226],
        [478,211],[511,248],[493,279],[531,289],[567,328],[541,370],[576,393],
        [548,430],[580,452],[560,492],verdun,[609,571],[661,610],[656,663]],14);
      road([[366,0],[451,158],[504,219],[577,316],[587,465],verdun]);
      road([[0,482],[221,450],[308,500],[477,515],verdun,[710,496],[917,530],[1000,556]]);
      road(supply,7);
      road([verdun,[659,456],fleury,douaumont,bezonvaux,[904,137]],3);
      road([verdun,[584,406],[607,338],louvemont,[662,182],caures,[644,0]],3);
      road([[202,585],[291,399],mort,[330,240],[298,122]],3);
      rail([[0,602],[287,578],[458,536],verdun,[664,558],[762,625],[890,660]]);
      trench(opening);
      trench([[500,249],[567,267],louvemont,[723,277],bezonvaux,[838,305],[870,391]]);
      trench([[548,391],froideterre,[655,393],fleury,souville,[758,441],[839,476]]);
      trench([[25,306],[92,290],hill304,[209,298],[259,337],mort,[376,282],[416,242]]);
      town([574,514],33);
      town([621,514],24);
      for (const p of [[346,605],[472,568],[572,313],[546,202],fleury,louvemont,bezonvaux,[804,360]]) town(p,12);
      for (const p of [douaumont,vaux,souville,froideterre,[582,442],[470,423],[496,509],[715,510]]) fort(p,10);
    },
    draw({i, f, t, still, unit, move, arrow, burst, dot, line, label, note, blend, ramp, blue, red, gold}) {
      // The village, fort and river sectors change hands at different times.
      const feb = [[420,136],[507,227],[564,290],[616,325],[686,352],[735,354],[802,334],[861,386],[935,469]];
      const july = [[420,223],[514,263],[556,326],[606,375],[673,412],[714,428],[773,420],[854,439],[935,469]];
      const dec = [[420,223],[514,263],[554,280],[602,250],[665,235],[744,224],[825,263],[889,359],[935,469]];
      const phase = i + f;
      const front = feb.map((p,n) => {
        const advance = n < 2 ? ramp(phase,3,4) : n < 6 ? ramp(phase,5.9,7) : ramp(phase,5,6);
        const rally = n === 4 ? ramp(phase,8.6,12) : n === 5 ? ramp(phase,9,11) :
          n === 6 || n === 7 ? ramp(phase,10.5,11.9) : ramp(phase,9,12);
        return blend(blend(p,july[n],advance),dec[n],rally);
      });
      if (i >= 2) {
        const west = [[0,198],[86,237],[166,344],[229,360],[302,339],[377,295]];
        front.unshift(...west.map((p,n) => blend(opening[n],p,ramp(phase,n < 3 ? 4 : 3,5))));
        line(front,"#fff5d6",4);
        line(front,red,2.3,[8,5]);
        line(supply,"#462f1f",9);
        line(supply,gold,6);
        for (let n = 0; n < supply.length-1; n++) {
          const v = still ? .45 : (t*.42+n*.4) % 1;
          const truck = [blend(supply[n],supply[n+1],v),blend(supply[n],supply[n+1],v+.13)];
          line(truck,"#fff4d0",8);
          line(truck,blue,5);
        }
        unit("second",i === 3 || i === 4 ? [263,381] : [608,456],[35,16]);
      }
      unit("fifth",i === 3 || i === 4 ? [239,117] : [740,66],[37,0]);
      function strike(path, color, progress = f) {
        line(path,color+"b0",2,[5,5]);
        arrow(path,color,progress);
      }
      if (i === 0) {
        unit("chasseurs",caures,[-46,30]);
        for (let n = 0; n < 8; n++) {
          const target = [485+n*46,124+29*Math.sin(n*2.87)];
          const start = [target[0]+46,27];
          const shell = still ? .5 : (t*.71+n*.37) % 1;
          line([start,target],"#9e381b9e",1.5,[4,6]);
          dot(blend(start,target,shell),3.2,gold,"#6a3321");
          burst(target,.83);
        }
        label("Bois des Caures",caures,[4,61]);
      } else if (i === 1) {
        move("ir24",[[759,151],[773,240],douaumont],f,[42,-24]);
        strike([caures,[637,214],louvemont],red);
        burst([691,306]);
      } else if (i === 2) {
        strike([verdun,[560,442],[520,375]],blue);
        strike([verdun,[645,450],fleury],blue);
        label("Voie Sacrée",supply[2],[0,-32],gold);
        note("From Bar-le-Duc",[275,577]);
      } else if (i === 3 || i === 4) {
        if (i === 3) {
          strike([[297,112],[337,196],[311,273]],red);
          strike([[432,145],[395,207],[360,250]],red);
          burst([344,218]);
        } else {
          strike([[149,167],[179,227],hill304],red);
          strike([[312,245],mort],red);
          burst([144,291]);
          burst([186,303]);
        }
        strike([[296,397],[302,332]],blue);
      } else if (i === 5) {
        move("div50",[[789,303],[814,350],vaux],f,[-39,-29]);
        unit("vaux",vaux,[47,19],1-.5*ramp(f,.74,1));
        burst([838,375]);
      } else if (i === 6) {
        move("alps",[[695,339],[666,367],fleury],f,[-48,-27]);
        strike([[589,291],[601,368]],red);
        burst(froideterre);
      } else if (i === 7) {
        strike([[743,370],[720,406],souville],red,ramp(f,0,.68));
        strike([[682,488],souville,[725,411]],blue,ramp(f,.48,1));
        burst(souville);
      } else if (i === 8) {
        strike([[613,453],[662,423],fleury],blue);
        strike([[642,471],[698,418]],blue);
        burst([677,394]);
      } else if (i === 9) {
        move("ricm",[[677,408],[713,378],douaumont],f,[-45,8]);
        for (let n = 0; n < 4; n++) burst([660+n*35,384-f*66],.72);
      } else if (i === 10) {
        strike([vaux,[876,322]],red,ramp(f,0,.55));
        strike([[772,458],[809,420],vaux],blue,ramp(f,.45,1));
      } else if (i === 11) {
        strike([[607,349],louvemont],blue);
        strike([douaumont,[745,242]],blue);
        strike([vaux,[845,329],bezonvaux],blue);
        label("Louvemont",louvemont,[-53,-21]);
        label("Bezonvaux",bezonvaux,[47,-21]);
      }
      if (i >= 6 && i <= 8) {
        unit("souville",souville,[42,23]);
        label("Fleury",fleury,[-44,0]);
        label("Froideterre",froideterre,[-51,-16]);
      }
      for (const [p,name,held] of [[douaumont,"Douaumont",phase>=1.72 && phase<9.8],
        [vaux,"Vaux",phase>=5.78 && phase<10.65],[souville,"Souville",false]]) {
        dot(p,9,held ? red : blue,"#fff4d7",2);
        dot(p,3,"#fff4d7");
        label("Fort "+name,p,[0,p===souville ? 24 : -26]);
      }
      label("Verdun",verdun,[0,28]);
      label("Le Mort-Homme",mort,[15,-23]);
      label("Hill 304",hill304,[-23,22]);
      note("Meuse",[470,192]);
      note("West bank",[209,425]);
      note("East bank",[810,505]);
    }
  });
})();
