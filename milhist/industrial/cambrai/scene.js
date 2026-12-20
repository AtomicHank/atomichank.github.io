(() => {
  const cambrai = [790,108], bourlon = [391,105], wood = [423,136], fontaine = [532,146];
  const havrincourt = [289,338], graincourt = [351,212], flesquieres = [408,305], cantaing = [548,227];
  const marcoing = [582,314], masnieres = [699,329], gouzeaucourt = [412,540], gonnelieu = [515,536];
  const start = [[121,0],[145,143],[207,263],[218,341],[267,374],[356,403],[463,437],[546,476],[576,567],[557,660]];
  const maximum = [[121,0],[181,131],[242,158],[338,151],[392,107],[475,134],[517,173],
    [553,211],[637,236],[713,296],[726,371],[659,431],[585,496],[576,567],[557,660]];
  const end = [[121,0],[157,127],[220,226],[273,250],[372,262],[488,298],[562,380],
    [488,461],[453,530],[473,598],[455,660]];

  window.battle = Industrial.scene({
    folder: "cambrai",
    eventHints: {0: "6:20 a.m.", 1: "Morning", 2: "Midday", 3: "Afternoon", 7: "Morning", 8: "Afternoon"},
    phases: [["The breach",0],["Bourlon Ridge",4],["Counterattack",7]],
    views: ["Follow action","Whole map","Flesquières","Canal crossings","Bourlon Ridge","Gouzeaucourt"],
    cameras: [[0,0,1000,660],[120,112,553,365],[343,116,593,391],[142,0,651,430],[201,234,643,424]],
    follow: [0,1,1,2,3,3,3,0,4,4,0],
    key: [["Britain","#165c99"],["Germany","#b02f23"],["Fire","#ffbe47"]],
    events: [
      ["20 Nov","20 November · 6:20 a.m.","The barrage lifts","British guns open fire without days of warning shots. As the barrage moves ahead, Mark IV tanks crush the wire. Crews drop bundles of brushwood into the trenches to bridge the gaps.","Hindenburg Line · surprise"],
      ["20 Nov","20 November · morning","Through Havrincourt","On the left, tanks and the 62nd Division push through Havrincourt. They break the next trench system and continue north toward Graincourt.","62nd Division · left flank"],
      ["20 Nov","20 November · midday","Guns on the ridge","The 51st Division has a harder fight at Flesquières. German field guns pick off tanks as they crest the ridge. The village holds out while British troops pass on either side.","Flesquières · advance stalls"],
      ["20 Nov","20 November · afternoon","A bridge gives way","A tank breaks through the canal bridge at Masnières. Troops of the 29th Division fight on, but the crossing cannot carry the force needed to break through toward Cambrai.","St Quentin Canal · Masnières"],
      ["21–22 Nov","21–22 November","Past Flesquières","The Germans leave Flesquières overnight. Highland troops push on through Cantaing to Fontaine. A German counterattack drives them back out the next morning.","Fontaine · changes hands"],
      ["23 Nov","23 November","Into Bourlon Wood","The British turn toward the heights west of Cambrai. The 40th Division pushes into Bourlon Wood while the Highlanders attack Fontaine again. Trees and buildings split the fighting into small groups.","Bourlon Ridge · close fighting"],
      ["27 Nov","27 November","A narrow salient","A fresh attack on Bourlon and Fontaine fails to secure the ridge. British commanders call off the offensive. German troops now face three sides of the ground the British have gained.","Third Army · exposed flanks"],
      ["30 Nov","30 November · morning","The southern blow","German infantry slip past British strongpoints under cover of mist and artillery fire. In the south they reach Gouzeaucourt. A second thrust near Bourlon makes less progress.","Second Army · counterattack"],
      ["30 Nov","30 November · afternoon","The Guards return","British Guards attack from the west and recapture Gouzeaucourt. The Germans still hold ground to the east, but the road north to the British rear is no longer open to them.","Guards Division · Gouzeaucourt"],
      ["1 Dec","1 December · night","Out of Masnières","After another day of fighting, the British give up Masnières. The line they are trying to defend still runs far to the north around Bourlon Wood.","Canal crossings · withdrawal"],
      ["4–7 Dec","4–7 December","A shorter line","The British withdraw from Bourlon to trenches north of Flesquières. They keep some of their gains in the north. Farther south, German forces hold ground beyond the old British front.","New front · 7 December"]
    ],
    units: {
      tank: ["Tanks","British Tank Corps, Mark IV tanks",0,"blue","tank"],
      d62: ["62nd","British 62nd (West Riding) Division",1,"blue","infantry"],
      d51: ["51st","British 51st (Highland) Division",2,"blue","infantry"],
      d29: ["29th","British 29th Division, including the Newfoundland Regiment",3,"blue","infantry"],
      d40: ["40th","British 40th Division",5,"blue","infantry"],
      guards: ["Guards","British Guards Division",8,"blue","infantry"],
      third: ["3rd","British Third Army, Julian Byng",6,"blue","army"],
      d54: ["54th","German 54th Infantry Division",2,"red","infantry"],
      second: ["2nd","German Second Army, Georg von der Marwitz",7,"red","army"]
    },
    terrain(map) {
      const {hill,river,road,rail,trench,town,line} = map;
      hill([402,132],146,65,-3);
      hill([411,293],126,37,17);
      hill([454,478],88,42,-45);
      hill([813,240],126,63,-28);
      map.wood(wood,65,38,8);
      map.wood([202,435],86,54,-40);
      map.wood([355,377],24,12,-8);
      map.wood([602,213],35,25,-28);
      map.wood([906,362],60,23,48);
      map.wood([581,594],28,21,40);
      river([[711,-4],[741,51],cambrai,[731,157],[648,222],[588,268],marcoing,
        [603,338],masnieres,[779,358],[807,404],[743,473],[682,532],[654,620],[623,664]],9);
      // The unfinished Canal du Nord was a dry obstacle on the British left.
      const cutting = [[257,0],[234,146],[246,232],[242,323],[203,384],[111,422],[59,491],[29,661]];
      line(cutting,"#70573e",8);
      line(cutting,"#dfbd8c",5);
      road([[0,299],[269,221],[411,178],fontaine,cambrai,[1001,166]],5);
      road([[0,464],havrincourt,flesquieres,cantaing,fontaine]);
      road([havrincourt,graincourt,bourlon,[383,0]]);
      road([gouzeaucourt,[442,442],[454,361],flesquieres,graincourt]);
      road([[0,571],gouzeaucourt,gonnelieu,[685,528],[998,503]],3);
      road([marcoing,[584,268],cantaing,[488,211],bourlon]);
      road([[267,660],gouzeaucourt,[551,411],masnieres,[765,201],cambrai]);
      rail([[0,147],[301,121],[405,77],[647,74],cambrai,[995,51]]);
      rail([[270,660],[384,552],[463,472],[498,380],marcoing,[663,233],cambrai]);
      trench([[168,0],[201,142],[235,226],[269,331],[322,357],[445,390],[562,438],[641,535],[628,660]]);
      trench([[189,0],[219,141],[250,234],[289,320],[383,358],[469,377],[587,421],[666,535],[643,660]]);
      trench([[239,0],[268,122],[316,253],[406,283],[531,323],[576,368],[679,414],[744,463]]);
      town(cambrai,55);
      for (const p of [bourlon,fontaine,graincourt,havrincourt,flesquieres,cantaing,marcoing,
        masnieres,gouzeaucourt,gonnelieu,[442,442],[454,361],[682,532],[792,354]]) town(p,14);
    },
    draw({i, f, ctx, point, k, move, arrow, dot, line, area, label, note, burst, unit, blend, ramp, blue, red, gold}) {
      line(start,"#fff6d7",4);
      line(start,blue,2,[7,6]);
      if (i >= 6) {
        area([...maximum,...start.slice().reverse()],"#1c689b28");
        line(maximum,blue,3);
      }
      // The tank silhouettes and their paired tracks follow the same path
      // even when the visitor changes the scale of the map.
      function tank(from,to,progress,disabled = false) {
        const a = point(from), b = point(blend(from,to,progress));
        ctx.save();
        ctx.translate(...b);
        ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
        const length = Math.hypot(b[0]-a[0],b[1]-a[1]);
        for (const side of [-1,1]) {
          ctx.fillStyle = "#5238279e";
          ctx.fillRect(-length,(side*6-1.5)*k,length,3*k);
        }
        ctx.scale(k,k);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = "#fff3cc";
        ctx.fillStyle = disabled ? "#4f372d" : "#1d3436";
        ctx.beginPath();
        ctx.roundRect(-14,-8,28,16,4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = disabled ? "#99633c" : "#718461";
        ctx.fillRect(-11,-5,21,10);
        ctx.fillRect(-4,-10,9,20);
        ctx.fillStyle = disabled ? "#392418" : blue;
        ctx.fillRect(1,-4,6,8);
        ctx.restore();
      }
      if (i <= 2) {
        const lanes = [[257,391,298,319],[308,411,343,340],[365,429,399,358],
          [425,447,464,375],[477,471,524,399],[517,486,565,417]];
        for (const [x,y,u,v] of lanes) {
          tank([x,y],[u,v],i ? 1 : .08+.92*f);
          if (i === 0) burst([u-32+36*f,v+32-60*f],.72);
        }
        unit("tank",i ? [464,375] : blend([425,447],[464,375],f),[27,40]);
        unit("d54",flesquieres,[32,-41]);
        if (i === 1) {
          move("d62",[havrincourt,[312,268],graincourt],f,[-44,0]);
          tank([303,326],[362,218],f);
          burst([336,230]);
        } else unit("d62",i === 0 ? [236,401] : graincourt,[-34,13]);
        if (i === 2) {
          move("d51",[[367,374],[398,332]],f,[-48,5]);
          for (const n of [-1,0,1]) {
            const target = [418+23*n,317+6*n];
            tank([398+27*n,358+7*n],target,ramp(f,0,.68),f>.68);
            if (f>.52) {
              line([[436,271],target],"#8d371d",2,[4,4]);
              burst(target,.8);
            }
          }
        } else unit("d51",[359,398],[-41,26]);
        if (i === 0) label("Hindenburg Line",[322,357],[-45,-53]);
      }
      if (i >= 3 && i <= 5) {
        if (i === 3) {
          move("d29",[[467,435],[565,389],masnieres],f,[-17,45]);
          tank([565,379],masnieres,ramp(f,.14,.75),f>.75);
          if (f>.75) {
            burst(masnieres);
            label("Broken bridge",masnieres,[38,36],gold);
          }
        } else unit("d29",masnieres,[46,14]);
        if (i === 4) {
          move("d51",[[398,332],flesquieres,cantaing,fontaine],ramp(f,0,.72),[-36,4]);
          if (f>.72) arrow([[661,121],fontaine,[515,184]],red,ramp(f,.72,1));
        } else if (i === 5) {
          move("d40",[[365,233],[398,178],wood],f,[-47,0]);
          move("d51",[[506,215],[518,168]],f,[42,15]);
          burst(wood);
          burst([518,162]);
        } else unit("d51",[398,332]);
      }
      if (i >= 6) {
        unit("third",[305,338],[-47,5]);
        if (i === 6) {
          arrow([[386,188],bourlon],blue,f);
          arrow([[477,205],fontaine],blue,f);
          burst(wood);
          burst(fontaine);
        }
        if (i === 7) {
          arrow([[260,41],[281,118],[283,173]],red,f);
          arrow([[810,429],[676,475],[512,456]],red,f);
          arrow([[711,557],gonnelieu,gouzeaucourt],red,f);
          burst([547,509]);
        }
        if (i === 8) {
          move("guards",[[255,559],gouzeaucourt,[466,535]],f,[2,-44]);
          burst([472,546]);
        }
        if (i === 9) {
          arrow([masnieres,[654,364],[566,399]],blue,f);
          burst([679,311]);
          unit("guards",gouzeaucourt,[37,24]);
        }
        if (i === 10) {
          arrow([wood,[384,218],[388,291]],blue,f);
          arrow([cantaing,[501,334]],blue,f);
          arrow([[663,502],[522,517],[480,548]],red,f);
          line(end,"#fff5d8",6);
          line(end,"#273435",3.5);
          label("7 December",end[3],[-46,-23],gold);
        }
      }
      unit("second",i >= 7 ? [751,385] : [671,161],[40,8]);
      dot(cambrai,6,red,"#fff3cf",2);
      label("Cambrai",cambrai,[4,-29]);
      label("Flesquières",flesquieres,[0,-24]);
      if (i < 3 || i === 10) {
        label("Havrincourt",havrincourt,[-53,-7]);
        label("Graincourt",graincourt,[0,-29]);
      }
      if (i >= 3 && i <= 6) {
        label("Fontaine",fontaine,[43,-19]);
        label("Cantaing",cantaing,[51,4]);
        label("Marcoing",marcoing,[-46,-17]);
      }
      label("Bourlon Wood",wood,[0,-40]);
      label("Masnières",masnieres,[44,-18]);
      if (i >= 7) {
        label("Gouzeaucourt",gouzeaucourt,[0,30]);
        label("Gonnelieu",gonnelieu,[36,-24]);
      }
      note("St Quentin Canal",[804,284]);
      note("Havrincourt Wood",[178,442]);
    }
  });
})();
