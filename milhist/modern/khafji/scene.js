window.battle = {
  folder: "khafji",
  eventHints: { 1: "20:00", 2: "Night", 4: "02:00", 5: "Morning", 6: "Daytime", 7: "Evening", 9: "Dawn", 10: "Morning", 11: "Relief" },
  phases: [["Border", 0], ["Al-Khafji", 4], ["Retaking town", 8]],
  views: ["Follow battle", "Border map", "Ground only"],
  art: { border: "border.webp", town: "town.webp" },
  key: [["Coalition", "#2475ab"], ["Iraq", "#bd4233"], ["Fire", "#ffc24e"]],
  events: [
    ["28 Jan", "28 January 1991", "The border screen", "Coalition observation posts watch the frontier with occupied Kuwait. Most residents have left al-Khafji. Two Marine reconnaissance teams remain inside.", "Before the offensive"],
    ["29 Jan", "29 January · 20:00", "Attack at al-Zabr", "Iraqi tanks approach Observation Post 4. Marine scouts pull back through the light armored vehicles of Company D. Firing spreads along the berm.", "Western sector · OP 4"],
    ["29 Jan", "29 January · late evening", "Fighting at the berm", "Farther east, Company A of 2nd Light Armored Infantry and coalition aircraft stop another Iraqi column at OP 1. The fighting at OP 4 costs lives on both sides.", "Central sector · OP 1"],
    ["29–30 Jan", "29–30 January · night", "The coast road", "The Iraqi 6th Armored Brigade receives orders to turn back. Near the Gulf, the Saudi screen withdraws and the 15th Mechanized Brigade advances toward town.", "Coastal sector · OP 8"],
    ["30 Jan", "30 January · by 02:00", "Iraq occupies the town", "Iraqi vehicles enter al-Khafji from the north. Marine observers watch from two buildings as Iraqi troops take positions around them.", "Reconnaissance teams inside"],
    ["30 Jan", "30 January · morning", "Two blocking forces", "Saudi commanders send the 5th Battalion north with regular army tanks. Qatar’s brigade and the Saudi 7th Battalion cover the southern road.", "North road still passable"],
    ["30 Jan", "30 January · daytime", "Tanks south of town", "Iraqi T-55s venture out of town. Qatari AMX-30 crews knock out three tanks and capture a fourth. Prisoners warn that another brigade may be coming.", "Southern approach"],
    ["30 Jan", "30 January · evening", "At the entrance arches", "After an artillery barrage, the Saudi 7th Battalion attacks with Qatari support. Heavy fire at the arches forces the column to withdraw.", "First attack turned back"],
    ["30–31 Jan", "30–31 January · night", "Attacks on the road", "Coalition aircraft strike Iraqi vehicles in Kuwait and along the coast road. The northern blocking force calls for air support as Iraqi troops try to get through.", "Air attacks north of town"],
    ["31 Jan", "31 January · early morning", "Fire from outside", "The concealed Marine teams direct fire from Batteries A and C of 1st Battalion, 12th Marines. Shells land close to the observers’ own positions.", "Observers still in town"],
    ["31 Jan", "31 January · morning", "Through the arches", "The Saudi 7th Battalion and Qatari tanks break into the streets. The Marine teams seize the chance to leave as fighting spreads across town.", "Second attack reaches town"],
    ["31 Jan", "31 January · afternoon", "A fresh battalion", "After hours of street fighting the Saudi 7th Battalion pulls back to resupply. The 8th Battalion takes its place and presses farther north.", "Saudi National Guard relief"],
    ["1 Feb", "1 February 1991", "Beyond al-Khafji", "Saudi forces advance through the town against light resistance and establish positions to the north. The Iraqi occupation is over.", "Coastal road recovered"]
  ],
  units: {
    a1: ["2/A", "2nd Platoon, A Company, 1st Reconnaissance Battalion, U.S. Marines", 1],
    d3: ["D/3 LAI", "D Company, 3rd Light Armored Infantry Battalion, U.S. Marines", 1],
    a2: ["A/2 LAI", "A Company, 2nd Light Armored Infantry Battalion, U.S. Marines", 2],
    a3: ["A/3 Recon", "Two teams, A Company, 3rd Reconnaissance Battalion, U.S. Marines", 4],
    "1-12": ["1/12", "1st Battalion, 12th Marines, artillery", 9],
    s5: ["5/2 NG", "5th Battalion, 2nd Saudi Arabian National Guard Brigade", 5],
    s7: ["7/2 NG", "7th Battalion, 2nd Saudi Arabian National Guard Brigade", 7],
    s8: ["8/2 NG", "8th Battalion, 2nd Saudi Arabian National Guard Brigade", 11],
    qatar: ["Qatar", "Qatari Brigade, including AMX-30 tank companies", 6],
    iraq6: ["6/3", "6th Armored Brigade, Iraqi 3rd Armored Division", 1, "red"],
    iraq5: ["5 Mech", "Iraqi 5th Mechanized Division", 0, "red"],
    iraq15: ["15/5", "15th Mechanized Brigade, Iraqi 5th Mechanized Division", 4, "red"]
  },
  draw({ctx, point, i, u, t, k, still, view, bg, line, arrow, dot, area, unit, label, note, ease, ramp, blend}) {
    const blue = "#14699d", red = "#b32d25", ink = "#2f3c3b", gold = "#ffc24e";
    const wide = view === 1 || i < 4 || i === 8;
    const fx = view !== 2;
    const phase = ease(u);
    bg(wide ? "border" : "town");
    function route(path, color, f = phase) {
      line(path, color + "b0", 2.2, [6, 6]);
      return arrow(path, color, f, .97, 5);
    }
    function burst(p, offset = 0) {
      if (!fx) return;
      const v = still ? .42 : (t * .62 + offset) % 1;
      dot(p, 6 + v * 20, "#d1662333", "#9d441d", 1.5);
      dot(p, 6, gold, "#984020", 2);
    }
    function air(target, shift) {
      if (!fx) return;
      const a = [target[0] - 195, target[1] + 176], b = [target[0] + 130, target[1] - 117];
      line([a, b], "#235779a6", 1.9, [8, 6]);
      const f = still ? .48 : (u * 1.6 + shift) % 1;
      const p = point(blend(a, b, f));
      ctx.save();
      ctx.translate(...p);
      ctx.scale(k, k);
      ctx.rotate(.84);
      ctx.beginPath();
      for (const xy of [[0,-19],[3,-8],[15,3],[15,6],[3,3],[3,10],[7,14],[7,16],[0,14],[-7,16],[-7,14],[-3,10],[-3,3],[-15,6],[-15,3],[-3,-8]]) ctx.lineTo(...xy);
      ctx.closePath();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "#fff3c8";
      ctx.fillStyle = "#1a425d";
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      if (f > .52 || still) burst(target, shift);
    }
    function barrage(from, to) {
      if (!fx) return;
      for (let j = 0; j < 3; j++) {
        const p = [to[0] + j * 22, to[1] - j * 7];
        line([from, p], "#803809a1", 1.4, [3, 5]);
        dot(blend(from, p, still ? .65 : (t * .71 + j / 3) % 1), 3.4, gold, ink);
        burst(p, j / 3);
      }
    }
    if (wide) {
      const border = [[-4,69],[82,79],[112,99],[169,177],[180,212],[177,248],[207,301],[249,353],[834,352]];
      line(border, "#fff5db", 4);
      line(border, ink, 2.1, [9, 5]);
      for (const [x, n] of [[228,4], [382,1], [521,2], [678,7], [813,8]]) {
        area([[x-8,367],[x,349],[x+8,367]], "#33352e", "#ffedc7", 1.5);
        if (n !== 2 && i < 4) label("OP " + n, [x,359], [1,22]);
      }
      const city = [846,414];
      dot(city, 12, i < 4 || i > 10 ? blue : red, "#fff8d2", 2);
      label("Al-Khafji", city, [48,10]);
      if (i <= 3) {
        const west = [[427,276],[339,310],[252,349]];
        const tank = i === 0 ? west[0] : i === 1 ? route(west,red) : i === 2 ? west[2] : route(west.reverse(),red);
        unit("iraq6",tank,[0,-40]);
        if (i < 2) unit("a1",i === 0 ? [223,352] : route([[223,352],[156,401]],blue),[-45,-4]);
        unit("d3",[209,394],[-32,36]);
        unit("a2",[377,388],[6,42]);
        if (i === 1 || i === 2) {
          burst([244,348]);
          air([310,322],.2);
        }
        if (i === 2) {
          route([[479,247],[411,310],[385,351]],red);
          air([411,310],.6);
        }
        unit("iraq5",[533,223]);
        const path = [[639,278],[738,348],[802,383],[841,406]];
        unit("iraq15", i === 3 ? route(path,red) : path[0], [3,-37]);
        unit("s5",i === 3 ? route([[779,392],[759,504]],blue) : [779,392],[-27,34]);
        if (i === 3) {
          route([[740,258],[790,318],[840,395]],red);
          air([752,286],.3);
        }
        unit("a3",city,[0,64]);
      } else {
        const north = [[850,497],[742,458],[733,372],[803,363]];
        unit("s5",i === 4 ? north[0] : i === 5 ? route(north,blue) : north[3],[-57,14]);
        if (i < 12) unit("iraq15",city,[0,-47]);
        if (i === 8) {
          route([[596,111],[676,190],[714,269],[786,343]],red);
          unit("iraq5",[676,190],[42,-20]);
          air([672,187],.25);
          air([732,285],.68);
          air([789,341],.16);
          label("Coast road",[718,265],[72,-19]);
        }
        const id = i > 10 ? "s8" : "s7";
        const advance = [[934,587],[870,474],[836,427],[821,372]];
        const f = i < 5 ? 0 : i === 5 ? phase*.55 : i < 10 ? .55 : i === 10 ? .55+.19*phase : i === 11 ? .74 : .74+.26*phase;
        unit(id, route(advance,blue,f),[-8,35]);
        if (i < 11) unit("qatar",[879,497],[-64,25]);
        if (i === 7 || i === 9) {
          unit("1-12",[693,559]);
          barrage([693,559],[818,418]);
        }
      }
      note("KUWAIT",[364,112]);
      note("SAUDI ARABIA",[404,530]);
      note("Persian Gulf",[838,152]);
      note("Al-Zabr",[172,300]);
      note("Salt flats",[650,502]);
      return;
    }
    const arches = [454,426], center = [593,321], south = [363,530], recon = [482,395];
    const road = [[360,620],south,[387,474],arches,[566,349],center];
    const north = [[372,584],[235,418],[218,183],[396,95],[504,84]];
    const held = [[461,411],[499,367],[559,318],[582,219],[610,256],[607,337],[675,386],[591,432],[508,432]];
    if (i < 12) {
      area(held, "#bc422528", red, 1.8, [5,4]);
      let p = [583,346];
      if (i === 4) p = route([[384,20],[542,68],[597,145],[600,297],p],red);
      if (i === 6) p = route([p,arches,[420,454]],red);
      if (i === 10) p = route([p,[603,289],[587,222]],red);
      if (i === 11) p = route([[587,222],[593,144],[515,65]],red);
      unit("iraq15",p,[46,-20]);
    }
    if (i >= 5) {
      unit("s5",i === 5 ? route(north,blue) : north.at(-1),[-51,27]);
      line([[476,108],[541,66]],blue,4.4);
    }
    if (i >= 5 && i <= 11) {
      let q = [364,551], a = [373,498];
      if (i === 5) {
        q = route([[357,638],q],blue);
        a = route([[281,614],[312,536],a],blue);
      }
      if (i === 6) {
        q = route([q,[404,466]],blue);
        burst([418,461]);
      }
      if (i === 7) {
        if (u < .32) barrage([148,524],[470,417]);
        const f = u < .7 ? ease(ramp(u,.28,.7)) : 1 - ease(ramp(u,.7,1));
        a = route([a,[400,468],arches,[481,414]],blue,f);
        if (u > .48) burst(arches);
      }
      if (i === 10) {
        a = route([a,arches,[517,398],[587,382]],blue);
        q = route([q,[388,474],arches,[516,411]],blue);
      }
      if (i === 11) a = route([[569,393],arches,[356,554]],blue);
      unit("s7",a,[-55,0]);
      if (i < 11) unit("qatar",q,[49,27]);
    }
    if (i === 7 || i === 9) unit("1-12",[148,524]);
    if (i === 9) barrage([148,524],[543,361]);
    if (i < 11) {
      const team = i < 10 ? recon : route([recon,arches,[365,512]],blue,ease(ramp(u,.37,1)));
      if (i < 10) {
        for (const p of [recon,[550,383]]) {
          dot(p,5,blue,"#ffefbe",1.5);
          if (i === 9 || i === 4) line([p,center],ink,1.8,[4,5]);
        }
      }
      unit("a3",team,[-32,-47]);
    }
    if (i === 11) unit("s8",route(road,blue),[31,24]);
    if (i === 12) {
      area(held,"#296a932d",blue,2,[5,4]);
      const p = route([center,[595,243],[595,139],[511,65]],blue);
      unit("s8",p,[45,-16]);
      line([[428,82],[547,37]],blue,4);
    }
    dot(arches,5,"#f7d081",ink,2);
    label("Entrance arches",arches,[-42,33]);
    label("Al-Khafji",center,[82,-12]);
    label("Water tower",[528,440],[47,32]);
    note("Persian Gulf",[787,204]);
    note("Refinery",[788,469]);
    note("Salt marsh",[424,264]);
    note("To Kuwait",[314,39]);
    note("Airstrip",[722,524]);
  }
};
