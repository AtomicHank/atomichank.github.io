// Samarra, 2004. The city plan follows McGrath, map 3. Unit sectors follow
// On Point II, figures 77 and 78. Streets between objectives are schematic.
window.battle = {
  folder: "samarra",
  phases: [["Entry", 0], ["1 October", 5], ["Transition", 10]],
  views: ["Follow battle", "Full city", "Street plan"],
  art: { city: "samarra.webp" },
  key: [["U.S.", "#3e98d0"], ["Iraq", "#39ae8d"], ["Insurgents", "#d45340"]],
  eventHints: { 2: "00:00", 3: "01:40", 4: "Dawn", 5: "07:00", 6: "08:20", 7: "08:22", 8: "11:00", 9: "Noon", 10: "Hospital", 11: "Evening", 13: "Families", 14: "Repairs" },
  events: [
    ["28 Sep", "28 September 2004", "A city on the Tigris", "After talks break down, the Iraqi government and U.S. commanders agree to isolate Samarra. The U.S. 1st Infantry Division prepares an assault from three directions.", "2nd Brigade · 1st Infantry Division"],
    ["30 Sep", "30 September · evening", "At the bridge", "U.S. troops report men unloading ammunition from boats below the crossing. Fire breaks out on the Tigris hours before the main advance.", "Western approach · Tigris barrage"],
    ["1 Oct", "1 October · midnight", "Three columns enter", "The 1st Battalion, 26th Infantry crosses from the west. A battalion of the 18th Infantry enters from the northeast as Abrams tanks advance from the southeast.", "Ground assault begins"],
    ["1 Oct", "1 October · 01:40", "The eastern roads", "The 4th Cavalry screens the approaches. The 9th Engineers report four earth barriers across routes east of the city. Fighting continues in the southeast.", "Eastern approaches blocked"],
    ["1 Oct", "1 October · before dawn", "A turn to the south", "Light infantry of the 14th Infantry passes through the 26th Infantry at the northwest edge of town. The new arrivals turn south along the river side of Samarra.", "Western neighborhoods"],
    ["1 Oct", "1 October · 07:00", "The Golden Mosque", "The 26th Infantry reaches the streets around the al-Askari shrine. Its B Company reports incoming fire. B Company of the 14th Infantry fights farther west.", "Al-Askari shrine · outer streets"],
    ["1 Oct", "1 October · 08:20", "The spiral minaret", "A roadside bomb hits a Bradley near the Malwiya minaret. The Iraqi 7th Battalion moves into the industrial area to the north. Iraqi special police secure the tower.", "Great Mosque · northern district"],
    ["1 Oct", "1 October · 08:22", "Armor in the southeast", "C Company of the 77th Armor reports fighting. Tanks advancing from the southeast face some of the strongest resistance in Samarra.", "Southern approach · Route Jazz"],
    ["1 Oct", "1 October · about 11:00", "Inside the shrine", "New York Army National Guard soldiers cordon off the al-Askari shrine. Iraqi troops of the 36th Commando Battalion enter the compound and detain fighters.", "Iraqi commandos secure the site"],
    ["1 Oct", "1 October · noon", "Two companies meet", "C Company of the 14th Infantry joins A Company of the 26th Infantry. Tanks lead the move south as soldiers on foot cover the side streets.", "Western sector · joint advance"],
    ["1 Oct", "1 October · later that day", "The city hospital", "The Iraqi 36th Commando Battalion also secures the hospital. Other Iraqi units take over positions in neighborhoods that U.S. troops have passed through.", "Samarra General Hospital"],
    ["1 Oct", "1 October · evening", "The advance slows", "U.S. and Iraqi forces hold the main objectives. In the west, troops of the 26th Infantry have pushed roughly another kilometer beyond the shrine.", "Main objectives held"],
    ["2 Oct", "2 October 2004", "Searching the blocks", "Soldiers search homes and other buildings for weapons and remaining fighters. Iraqi troops guard the streets as the battalions settle into separate districts.", "House searches and patrols"],
    ["3 Oct", "3 October · daytime", "Families emerge", "Residents come out of hiding to find shortages of water and food. Some leave by boat, waving white flags. The hospital reports women and children among the dead.", "Civilians along the river"],
    ["3 Oct", "3 October · afternoon", "From combat to repairs", "The brigade shifts its focus to security and reconstruction. Engineers and civil affairs teams organize work on the bridge, hospital and water system while patrols continue.", "Repairs begin · security continues"]
  ],
  units: {
    "1-26": ["1/26", "1st Battalion, 26th Infantry, 1st Infantry Division", 2],
    "a-1-26": ["A/1-26", "A Company (Apache), 1st Battalion, 26th Infantry", 9],
    "b-1-26": ["B/1-26", "B Company, 1st Battalion, 26th Infantry", 5],
    "1-18": ["1/18", "1st Battalion, 18th Infantry, 1st Infantry Division", 2],
    "1-77": ["1/77", "1st Battalion, 77th Armor, 1st Infantry Division", 2],
    "c-1-77": ["C/1-77", "C Company, 1st Battalion, 77th Armor", 7],
    "1-4": ["1/4 Cav", "1st Squadron, 4th Cavalry, 1st Infantry Division", 3],
    "a-1-4": ["A/1-4", "A Troop, 1st Squadron, 4th Cavalry", 3],
    "9-en": ["9 Eng", "9th Engineer Battalion, 1st Infantry Division", 3],
    "1-14": ["1/14", "1st Battalion, 14th Infantry, 25th Infantry Division", 4],
    "b-1-14": ["B/1-14", "B Company, 1st Battalion, 14th Infantry", 5],
    "c-1-14": ["C/1-14", "C Company, 1st Battalion, 14th Infantry", 9],
    "2-108": ["2/108", "2nd Battalion, 108th Infantry, New York Army National Guard", 8],
    "c-2-108": ["C/2-108", "C Company, 2nd Battalion, 108th Infantry", 1],
    "7-ia": ["7 IA", "7th Battalion, Iraqi Army", 6, "green"],
    "202-ng": ["202 NG", "202nd Battalion, Iraqi National Guard", 10, "green"],
    "36-cdo": ["36 Cdo", "36th Commando Battalion, Iraqi forces", 8, "green"],
    fighters: ["Fighters", "Insurgent groups in Samarra, shown collectively", 5, "red"]
  },
  draw({ctx, k, i, u, t, view, still, bg, point, unit, label, note, dot, line, area, arrow, ease, ramp, blend}) {
    const blue = "#146297", jade = "#087356", red = "#b32f26", ink = "#2b3937";
    const gold = "#ffc34a", cream = "#fff3cf";
    const f = ease(u);
    // Each frame describes a source rectangle in the same 1000 × 660 city plan.
    const windows = {
      1: [0, 100, 482], 4: [45, 93, 582], 5: [112, 130, 414],
      6: [218, 0, 600], 7: [418, 216, 550], 8: [160, 164, 357],
      9: [130, 223, 474], 10: [96, 93, 549], 13: [0, 130, 571]
    };
    const [x0, y0, span] = (!view && windows[i]) || [0, 0, 1000];
    bg("city", [x0,y0,span,span*.66]);
    const pos = ([x,y]) => [(x-x0)*1000/span,(y-y0)*1000/span];
    const project = points => points.map(pos);
    const bridge = [85,271], shrine = [294,265], tower = [391,132], hospital = [399,247];
    const crossing = [[15,305],[65,288],[91,264],[115,216],[144,191],[193,184],[242,195],[276,224]];
    const northeast = [[893,104],[785,177],[716,221],[642,275],[527,279]];
    const south = [[693,616],[650,546],[631,482],[638,415],[624,360]];
    const westRoad = [[194,185],[237,202],[224,228],[229,278],[236,359],[242,432],[247,509]];
    function landmark(title, p, offset, c=ink) {
      dot(pos(p), 4.1, cream, c, 2);
      label(title,pos(p),offset,c);
    }
    function roadName(name, p) { note(name,pos(p)); }
    function marker(id,p,offset) { unit(id,pos(p),offset); }
    function advance(id,path,offset,color=blue,amount=f) {
      line(project(path),color+"bd",2,[6,5]);
      const tip=arrow(project(path),color,amount,.98,5);
      if (id) unit(id,tip,offset);
    }
    // A gold ring identifies an event site. Its size carries no distance information.
    function ring(p, color=gold, radius=18, amount=1) {
      const [x,y]=point(pos(p));
      const v=still ? .5 : .5+.5*Math.sin(t*2.7);
      ctx.save();
      ctx.translate(x,y);
      ctx.lineWidth=4.8*k;
      ctx.strokeStyle="#15211e97";
      ctx.beginPath();
      ctx.arc(0,0,(radius+v*2)*k,-Math.PI/2,Math.PI*(2*amount-.5));
      ctx.stroke();
      ctx.strokeStyle=color;
      ctx.lineWidth=2.5*k;
      ctx.stroke();
      ctx.restore();
    }
    function roadblock(p,angle=0) {
      const [x,y]=point(pos(p));
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(angle);
      ctx.scale(k,k);
      ctx.fillStyle=ink;
      ctx.fillRect(-4,-13,8,26);
      ctx.fillStyle=gold;
      for(let a=-11; a<=9; a+=7) ctx.fillRect(-2,a,4,4);
      ctx.restore();
    }
    function boat(p,angle,white=false) {
      const [x,y]=point(pos(p));
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(k,k);
      ctx.rotate(angle);
      ctx.lineWidth=1.6;
      ctx.strokeStyle="#fff6d5aa";
      for (const sign of [-1,1]) {
        ctx.beginPath();
        ctx.moveTo(-5,sign*3);
        ctx.lineTo(-18,sign*7);
        ctx.stroke();
      }
      ctx.fillStyle="#573e2b";
      ctx.beginPath();
      ctx.moveTo(-7,-3);ctx.lineTo(4,-3);ctx.lineTo(9,0);
      ctx.lineTo(4,3);ctx.lineTo(-7,3);ctx.closePath();
      ctx.fill();ctx.strokeStyle=cream;ctx.stroke();
      if (white) {
        ctx.rotate(-angle);ctx.fillStyle="#fff";
        ctx.strokeStyle=ink;ctx.lineWidth=1.2;
        ctx.beginPath();ctx.moveTo(-2,0);ctx.lineTo(-2,-16);
        ctx.lineTo(10,-16);ctx.lineTo(10,-8);ctx.lineTo(-2,-8);
        ctx.fill();ctx.stroke();
      }
      ctx.restore();
    }
    function sector(poly, color=jade) {
      area(project(poly),color+"36",color,1.8,[6,4]);
    }
    const nw = [[187,186],[269,151],[270,205],[224,250],[228,267],[152,269]];
    const north = [[373,105],[421,34],[527,47],[590,93],[578,158]];
    if (view === 2) {
      // Mark the named routes beneath the current action. Street labels come last.
      for (const path of [
        [[195,184],[373,106],[585,161],[885,231]],
        [[146,268],[282,267],[291,278],[495,273],[704,315],[765,341],[779,328],[854,344]],
        [[172,430],[242,428],[311,396],[407,349],[680,417],[820,444]],
        [[178,511],[324,505],[397,477],[432,495],[647,545],[763,567]]
      ]) line(path,"#71472dca",2.5);
    }
    if (i===0 || i===2) {
      const preview=i===0;
      const paths=[["1-26",crossing,[15,42]],["1-18",northeast,[25,-33]],["1-77",south,[48,-8]]];
      for (const [id,path,offset] of paths) {
        if (preview) {
          line(project(path),blue,2.4,[7,6]);
          arrow(project(path),blue,.38+.56*f,.72,4);
          marker(id,path[0],offset);
        } else advance(id,path.slice(0,-1),offset);
      }
      marker("fighters",[336,304],[8,37]);
      if (!preview) {
        ring([236,202]);
        ring([630,469]);
        marker("fighters",[648,442],[-40,-25]);
      }
      landmark("Al-Askari shrine",shrine,[-34,-26]);
      landmark("Spiral minaret",tower,[38,-24]);
      landmark("Tigris bridge",bridge,[62,16]);
      roadName("Samarra",[513,350]);
    } else if (i===1) {
      boat(blend([64,313],[77,327],f),.5);
      boat(blend([85,349],[105,389],f),1.23);
      ring(bridge);
      marker("c-2-108",[130,328],[40,27]);
      marker("fighters",[103,361],[-48,22]);
      marker("1-26",[43,296],[-16,40]);
      line(project(crossing.slice(0,6)),blue,2,[7,4]);
      landmark("Bridge and barrage",bridge,[0,-46]);
      landmark("City entrance",[194,184],[51,-18]);
      roadName("Al-Askari shrine", [304,289]);
    } else if (i===3) {
      const edge=[[350,44],[548,64],[792,111],[913,196],[940,371],[844,507],[729,576]];
      line(project(edge),blue,2.5,[9,5]);
      marker("1-4",[663,87]);
      marker("a-1-4",[784,544]);
      marker("9-en",[932,326],[-62,-15]);
      for (let j=0;j<4;j++) {
        const p=[[926,235],[917,357],[913,471],[888,594]][j];
        if (still || u>=j*.18) roadblock(p,.24);
        else dot(pos(p),4,cream,ink,1.4);
      }
      marker("fighters",[699,439]);
      landmark("Eastern roads",[920,357],[-53,35]);
      landmark("Samarra",shrine,[-20,18]);
      roadName("Route Jazz",[487,349]);
    } else if (i===4) {
      advance("1-14",westRoad.slice(0,5),[-42,12]);
      advance("1-26",[[225,220],[252,247],[275,262]],[43,-24]);
      marker("202-ng",[192,223],[-39,-13]);
      marker("fighters",[270,367],[42,0]);
      landmark("Al-Askari shrine",shrine,[51,26]);
      landmark("Bridge",bridge,[0,-31]);
      roadName("20th Street",[179,322]);
    } else if (i===5) {
      const outer=[[253,231],[296,213],[330,237],[334,284],[307,310],[253,303],[240,271]];
      area(project(outer),"#c7562a20",red,1.6,[5,4]);
      ring(shrine);
      marker("b-1-26",[271,262],[-42,-28]);
      marker("fighters",[308,244],[43,-17]);
      advance("b-1-14",[[211,266],[208,292],[218,331]],[-32,15]);
      landmark("Al-Askari shrine",shrine,[35,42]);
      roadName("Route Celtics",[394,299]);
    } else if (i===6) {
      sector(north);
      advance("7-ia",[[519,23],[487,64],[464,90]],[34,-10],jade);
      advance("1-18",[[639,221],[572,187],[464,174]],[20,35]);
      ring(tower);
      landmark("Spiral minaret",tower,[-60,-24]);
      landmark("Great Mosque",[383,162],[-54,23]);
      roadName("Industrial district",[542,115]);
      roadName("Al-Askari shrine",[314,287]);
    } else if (i===7) {
      advance("c-1-77",south.slice(1),[40,14]);
      marker("fighters",[597,397],[-45,3]);
      ring([637,407]);
      landmark("Route Jazz",[704,424],[55,-19]);
      landmark("Route Heat",[647,546],[-64,-8]);
      roadName("50th Street",[721,344]);
    } else if (i===8) {
      // The blue cordon remains in place as the Iraqi counter enters the courtyard.
      const cordon=[[265,250],[286,235],[317,242],[325,271],[311,294],[277,294],[258,277],[265,250]];
      line(project(cordon),cream,5);
      line(project(cordon),blue,3,[8,5]);
      for (const p of cordon.slice(0,-1)) dot(pos(p),4.4,blue,cream,1.3);
      marker("2-108",[269,247],[-51,-26]);
      advance("36-cdo",[[234,271],[269,275],shrine],[22,44],jade);
      ring(shrine,f<.77 ? gold : "#54dbaa",21);
      landmark("Al-Askari shrine",shrine,[82,-32]);
      roadName("Route Celtics",[389,294]);
    } else if (i===9) {
      const meet=[310,395];
      const together=ease(ramp(u,.36,1));
      const first=ease(ramp(u,0,.36));
      const path=[meet,[318,421],[337,444],[388,473]];
      const teams=[["a-1-26",[[292,310],[292,341],meet],[42,-23]],["c-1-14",[[235,406],[275,408],meet],[-42,14]]];
      for(const [id,p,offset] of teams) {
        advance(together ? null : id,p,offset,blue,first);
      }
      if(together) {
        advance("a-1-26",path,[44,-20],blue,together);
        advance("c-1-14",path,[-39,29],blue,together*.85);
      }
      ring(meet);
      marker("fighters",[389,419],[31,-19]);
      landmark("Linkup",meet,[9,-48]);
      roadName("Route Jazz",[472,343]);
      roadName("Route Heat",[466,523]);
    } else if (i===10) {
      sector(nw);
      marker("202-ng",[203,227]);
      marker("2-108",[278,279],[-21,39]);
      marker("36-cdo",hospital,[43,35]);
      ring(hospital,jade,18);
      landmark("General hospital",hospital,[35,-38]);
      landmark("Al-Askari shrine",shrine,[-43,-24]);
      roadName("Tigris",[138,176]);
    } else if (i===11 || i===12) {
      sector(nw);
      sector(north);
      marker("202-ng",[195,225]);
      marker("7-ia",[477,91]);
      if (i===11) {
        advance("1-26",[[320,278],[422,276],[490,273]],[15,39]);
        marker("1-18",[610,224]);
        marker("1-77",[633,458]);
        marker("1-14",[244,447]);
      } else {
        const blocks=[
          [[232,287],[288,281],[304,390],[241,423]],
          [[320,289],[422,279],[399,345],[316,389]],
          [[470,182],[565,201],[546,273],[448,262]],
          [[575,296],[687,322],[667,412],[532,378]],
          [[479,513],[406,472],[423,375],[513,389]]
        ];
        for (const [j,p] of blocks.entries()) {
          if (still || u>=j*.17) area(project(p),"#3475a34d",blue,1.7,[5,4]);
        }
        marker("1-14",[251,360],[-37,0]);
        marker("1-26",[369,313],[33,13]);
        marker("1-18",[535,231],[40,-18]);
        marker("1-77",[635,397],[35,15]);
      }
      landmark("Al-Askari shrine",shrine,[-40,-22]);
      landmark("Spiral minaret",tower,[-48,-18]);
      roadName("Route Heat",[514,541]);
    } else if (i===13) {
      boat(blend([80,350],[103,424],f),1.25,true);
      boat(blend([104,444],[107,495],f),1.5,true);
      landmark("Families leaving",[100,404],[90,4]);
      landmark("General hospital",hospital,[34,-30]);
      ring(hospital);
      roadName("Tigris",[50,331]);
      roadName("Samarra",[341,380]);
    } else if (i===14) {
      marker("9-en",[153,206],[38,-14]);
      marker("202-ng",[193,265],[33,25]);
      marker("7-ia",[504,111]);
      marker("1-4",[676,187]);
      for (const [j,p] of [bridge,hospital,shrine].entries()) {
        ring(p,jade,13,still ? 1 : .15+.85*ease(ramp(u,j*.18,j*.18+.55)));
      }
      landmark("Bridge",bridge,[29,42]);
      landmark("Hospital",hospital,[40,-33]);
      landmark("Shrine gates",shrine,[-19,38]);
      roadName("Route Celtics",[618,277]);
    }
    if (span===1000 || i===1 || i===4) roadName("Tigris",[108,138]);
    if (span===1000 && i!==7) roadName("Route Jazz",[540,413]);
    if (view === 2) {
      for (const [name,p] of [["Route Clippers",[233,122]],["Route Lakers",[751,155]],["Route Celtics",[659,279]],
        ["Route Heat",[538,546]],["20th St",[223,351]],["30th St",[434,320]],["40th St",[542,371]],["50th St",[702,456]]]) {
        if (name==="Route Celtics" && (i===8 || i===14)) continue;
        if (name==="Route Heat" && [7,9,11,12].includes(i)) continue;
        if (name==="20th St" && i===4) continue;
        roadName(name,p);
      }
    }
  }
};
