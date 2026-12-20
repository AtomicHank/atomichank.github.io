window.battle = {
  folder: "mosul",
  phases: [["East Mosul", 0], ["West bank", 6], ["Old City", 11]],
  views: ["Follow battle", "Whole city", "River crossings"],
  art: { city: "city.webp" },
  key: [["Iraq", "#3285b3"], ["ISIS", "#c64937"], ["Bridge", "#ffd16f"]],
  units: {
    iraq15: ["15 Div", "Iraqi Army, 15th Infantry Division", 0],
    iraq16: ["16 Div", "Iraqi Army, 16th Infantry Division", 4],
    iraq9: ["9 Arm", "Iraqi Army, 9th Armored Division", 2],
    krg: ["KRG", "Peshmerga forces of the Kurdistan Region", 0, "green"],
    cts: ["CTS", "Iraqi Counter Terrorism Service", 1],
    fp: ["FP", "Iraqi Federal Police", 7],
    erd: ["ERD", "Iraqi Emergency Response Division", 8],
    isis: ["ISIS", "Islamic State fighters in Mosul", 3, "red"]
  },
  events: [
    ["17 Oct", "17 October 2016", "Closing on Mosul", "Iraqi troops and Kurdish Peshmerga advance across the Nineveh Plain. The army approaches from north and south while the Peshmerga take villages to the east.", "Operations begin outside the city"],
    ["1 Nov", "1 November 2016", "The eastern edge", "Iraqi Counter Terrorism Service troops reach Gogjali and fight their way toward al-Karama. Attacks from side streets slow the advance.", "First foothold in the east"],
    ["6–7 Dec", "6–7 December 2016", "An isolated column", "Tanks of the 9th Armored Division push toward al-Salam Hospital. ISIS cuts in behind them. Iraqi special operations troops and coalition aircraft help the column withdraw.", "Southeast · al-Wahda"],
    ["28 Dec", "28 December 2016", "The last crossing", "An airstrike disables the last road bridge still in use. Damage to the five crossings limits vehicle traffic between the two banks. Fighters still use small boats.", "Five bridges disabled"],
    ["29 Dec", "29 December 2016", "Three axes of advance", "After a pause to regroup, Iraqi forces attack from the north, east and southeast. Federal Police and army units move toward the river in southern Mosul.", "Offensive resumes"],
    ["Jan ’17", "January 2017", "The university", "Iraqi troops reach the Tigris in the south. The Counter Terrorism Service fights through the university campus in the north as other forces close on the river.", "Eastern bridge approaches"],
    ["24 Jan", "24 January 2017", "The eastern bank", "Iraq announces control of eastern Mosul. Fighters retreat across the river under fire. Iraqi commanders shift forces to the southern approaches to western Mosul.", "East bank in Iraqi hands"],
    ["19 Feb", "19 February 2017", "A turn to the south", "The western offensive begins. Army units move up from the south and southwest. The Federal Police and Emergency Response Division approach the airport.", "Western offensive begins"],
    ["23–24 Feb", "23–24 February 2017", "The airport", "Iraqi troops take the airport and the neighboring Ghazlani military base. The runway and barracks give them space to assemble on the edge of the city.", "Southern foothold"],
    ["Early Mar", "Early March 2017", "Government buildings", "Police and Emergency Response troops reach the government complex just south of the Old City. To the west, the 9th Armored Division cuts the highway out of Mosul.", "Fighting near the Old City"],
    ["17 Mar", "17 March 2017", "Shelter in al-Jadida", "A coalition strike on two ISIS snipers brings down a building where families have sought shelter. A U.S. investigation later counts 105 civilian deaths.", "Western residential districts"],
    ["4 May", "4 May 2017", "A northern front", "The 9th Armored Division and Emergency Response units attack from the northwest. ISIS still holds the Old City and neighborhoods along the west bank.", "Northwest approaches"],
    ["18 Jun", "18 June 2017", "Into the Old City", "Iraqi forces attack the Old City from three sides. Narrow lanes limit vehicle movement. Families try to reach Iraqi positions through streets under fire.", "West bank · Old City"],
    ["21 Jun", "21 June 2017", "The minaret falls", "ISIS blows up the al-Nuri Mosque and its leaning minaret. The fighters still hold streets between the mosque and the river.", "Al-Nuri Mosque destroyed"],
    ["29 Jun", "29 June 2017", "The mosque ruins", "Iraqi forces reach the ruins of the mosque. The fighting moves into a narrow strip of streets along the Tigris. Civilians are still trapped there.", "Riverside streets"],
    ["10 Jul", "10 July 2017", "Victory announced", "Iraq announces the end of the operation. Scattered fighting continues. Unexploded ordnance, destroyed homes and broken water lines delay the return of displaced families.", "After nine months of fighting"]
  ],
  draw({i, u, t, view, still, bg, point, ctx, k, arrow, dot, line, area, unit, label, note, ease, ramp, blend, mix}) {
    const blue = "#146697", red = "#b3322b", green = "#236349", ink = "#2c3837", gold = "#ffd16f";
    const f = ease(u);
    // Keep a single geographic coordinate system as the view closes on the west bank.
    const frame = view === 1 ? [0,0,1000,660] : view === 2 ? [107,63,580,382.8] :
      i < 7 ? [0,0,1000,660] : i <= 11 ? [0,137,708,467.28] : [193,236,313,206.58];
    const [left,top,width,height] = frame;
    bg("city",frame);
    const pos = ([x,y]) => [(x-left)/width*1000,(y-top)/height*660];
    const route = (pts,c=blue,amount=f) => {
      const path = pts.map(pos);
      line(path,c+"9c",2.5,[6,5]);
      return arrow(path,c,amount,1,5);
    };
    function move(id,path,offset=[0,0],color=blue,amount=f) {
      unit(id,route(path,color,amount),offset);
    }
    function site(name,xy,offset=[0,-26]) {
      const p=pos(xy);
      dot(p,4.2,"#fdf1cc",ink,2);
      label(name,p,offset);
    }
    const bridges = [[270,150],[236,232],[305,280],[381,325],[440,387]];
    const oldCity = [[262,317],[300,290],[347,316],[378,334],[408,373],[349,390],[303,379],[273,353]];
    const mosque = [345,346], east = [686,320], hospital = [679,411], airport = [440,509];
    // Tinted outlines identify the focus of the event, not precise lines of control.
    const focus = [
      [[855,235],[975,247],[971,326],[883,325]],
      [[739,246],[967,259],[928,337],[744,356]],
      [[613,372],[718,367],[760,439],[679,468]],
      [], [], [[346,139],[372,115],[445,142],[421,187],[360,168]],
      [], [[230,542],[368,427],[469,432],[508,582],[278,586]],
      [[354,436],[408,417],[456,453],[498,583],[447,599],[409,560]],
      [[316,370],[403,367],[432,416],[373,435]],
      [[152,359],[224,346],[272,384],[242,432],[177,434]],
      [[90,186],[159,203],[265,280],[233,328],[99,300]]
    ];
    if (i < 12 && focus[i].length) area(focus[i].map(pos),"#ffe18c47","#854a25",2,[5,4]);
    if (i >= 9) area(oldCity.map(pos), i < 15 ? "#af3b2928" : "#166e9531", i < 15 ? red : blue, 2,[6,5]);
    for (const xy of bridges) {
      const p = pos(xy);
      dot(p,5.2,gold,ink,1.9);
      if (i >= 3) {
        const [x,y] = point(p);
        ctx.save();
        ctx.translate(x,y);
        ctx.scale(k,k);
        ctx.beginPath();
        ctx.moveTo(-3,-3);ctx.lineTo(3,3);ctx.moveTo(3,-3);ctx.lineTo(-3,3);
        ctx.strokeStyle="#742415";ctx.lineWidth=2.3;ctx.stroke();
        ctx.restore();
      }
    }
    if (i === 0) {
      move("iraq15",[[272,642],[282,566]],[-29,0]);
      move("iraq16",[[420,16],[447,69]],[0,11]);
      move("iraq9",[[880,615],[806,527]]);
      move("krg",[[965,90],[853,171]],[-14,12],green);
      unit("isis",pos(east));
      site("Gogjali",[920,285]);
    } else if (i === 1) {
      move("cts",[[956,296],[868,295],[777,303]],[0,-43]);
      move("isis",[[729,388],[764,328]],[-27,36],red);
      site("Gogjali",[922,282],[0,40]);
      site("Al-Karama",[779,314],[-65,-19]);
    } else if (i === 2) {
      const thrust = [[830,514],[747,447],hospital,[604,395]];
      const x = u < .54 ? ease(ramp(u,0,.54)) : 1 - .78*ease(ramp(u,.54,1));
      move("iraq9",thrust,[21,36],blue,x);
      move("isis",[[621,318],[708,354],[734,426]],[-24,-35],red,ease(ramp(u,.2,.6)));
      move("cts",[[852,332],[792,386],[726,429]],[36,-11],blue,ease(ramp(u,.4,.92)));
      site("Al-Salam Hospital",hospital,[-55,36]);
    } else if (i === 3 || i === 6) {
      for (let j = 0; j < 3; j++) {
        const v = still ? .45 : (t*.24+j*.32)%1;
        const path = [[337+j*18,265+j*11],[307+j*18,316+j*11]];
        line(path.map(pos),ink,1.5,[3,4]);
        dot(pos(blend(...path,v)),3.6,"#ffefcb",red,2);
      }
      unit("isis",pos([322,349]),[-37,15]);
      if (i === 3) {
        unit("cts",pos([715,289]));
        for (const xy of bridges) dot(pos(xy),10+(still ? 3 : f*11),"#ffd36c36","#773e28",1.5);
        site("Five crossings",bridges[2],[-91,4]);
      } else {
        for (const xy of [[296,147],[251,224],[324,264],[402,310],[459,369]]) dot(pos(xy),5,blue,"#fff5ce",1.6);
        unit("iraq16",pos([395,154]));
        unit("cts",pos([502,292]));
        unit("fp",pos([583,464]));
      }
    } else if (i === 4 || i === 5) {
      const north = [[661,83],[575,166],[460,150]], southeast = [[762,485],[661,435],[492,397]];
      const middle = [[756,302],[555,270],[404,161]];
      function advance(id,path,offset){
        move(id,i===4 ? path.slice(0,2) : path.slice(1),offset);
      }
      advance("iraq16",north,[0,-36]);
      advance("iraq9",southeast,[8,36]);
      advance("cts",middle,[-7,37]);
      unit("isis",pos(i===4 ? [463,299] : [336,202]));
      site("University",[406,155],[-42,-12]);
      if (i === 5) move("fp",[[646,481],[541,445],[477,407]],[-42,20]);
    }
    if (i === 7 || i === 8) {
      const axes = [
        ["fp",[[470,589],[444,544],[420,461]],[37,0]],
        ["erd",[[396,587],[371,536],[389,460]],[-40,14]],
        ["iraq9",[[232,568],[166,497],[88,420]],[-12,-31]]
      ];
      for (const [id,path,offset] of axes) move(id,i===7 ? path.slice(0,2) : path.slice(1),offset);
      unit("isis",pos([360,396]));
      if (i === 8) site("Ghazlani base",[384,456],[-50,-24]);
    }
    if (i === 9) {
      move("iraq9",[[85,423],[63,344],[74,274]],[29,-16]);
      move("erd",[[407,456],[387,397]],[37,12]);
      move("fp",[[341,452],[347,402]],[-34,28]);
      unit("isis",pos(mosque),[-22,-29]);
      site("Government complex",[373,396],[73,-28]);
    }
    if (i === 10) {
      const siteXY=[219,392];
      unit("cts",pos([169,432]),[-15,33]);
      unit("fp",pos([374,406]),[20,35]);
      dot(pos(siteXY),11+f*7,"#ffdf842f","#9a4428",1.75);
      site("Al-Jadida",siteXY,[-32,-44]);
    }
    if (i === 11) {
      move("iraq9",[[49,152],[118,202],[158,262]],[-30,-12]);
      move("erd",[[166,156],[212,225],[242,265]],[37,-11]);
      unit("isis",pos([305,316]));
      unit("cts",pos([226,355]));
      site("17 Tammuz",[125,231],[-36,33]);
    }
    if (i >= 12) {
      const end = [[363,330],[379,338],[403,367],[390,381],[368,370],[355,352]];
      if (i < 15) {
        const amount = i === 12 ? .23*f : i === 13 ? .23+f*.23 : .46+f*.54;
        const rim = [[270,319],[298,298],[350,321],[384,349],[405,372],[351,381]];
        area(rim.map((p,j)=>pos(blend(p,end[j],amount))),"#9b1d1b4a",red,2,[4,3]);
        unit("isis",pos([mix(327,381,amount),mix(330,350,amount)]),[35,-25]);
      }
      if (i === 12) {
        move("cts",[[225,350],[269,340],[292,341]],[-21,-28]);
        move("fp",[[338,423],[326,396],[321,377]],[-33,0]);
        move("iraq16",[[238,269],[282,295],[304,308]],[-27,5]);
      } else if (i < 15) {
        move("cts",i === 13 ? [[283,341],[312,347]] : [[312,347],mosque,[365,350]],[-38,6]);
        move("fp",i === 13 ? [[321,377],[338,373]] : [[338,373],[367,370]],[0,38]);
      } else {
        unit("cts",pos([353,350]),[-29,30]);
        unit("fp",pos([395,374]),[36,13]);
        for (const p of end) dot(pos(p),4.4,blue,"#fff4cf",1.4);
      }
      if (i === 13) dot(pos(mosque),8+f*15,"#a64a1f3a",red,1.8);
      site(i < 13 ? "Al-Nuri Mosque" : "Al-Nuri ruins",mosque,[-32,-51]);
      note("Old City",pos([272,369]));
    } else {
      site("Old City",mosque,[-58,12]);
    }
    if (i < 9 || view === 1) site("Airport",airport,[40,4]);
    if (view === 2) {
      site("North crossing",bridges[0],[5,-34]);
      site("South crossing",bridges[4],[68,-15]);
    }
    note("Tigris",pos(i >= 12 ? [406,346] : [180,108]));
    if (i < 12 || view === 1) {
      note("West Mosul",pos([158,393]));
      note("East Mosul",pos([667,214]));
      note("Nineveh",pos([503,229]));
    }
  }
};
