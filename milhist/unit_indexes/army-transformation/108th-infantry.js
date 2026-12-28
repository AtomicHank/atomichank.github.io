// The Third New York has an extended record with five columns and postwar exchanges.
window.show108th = function (context) {
  "use strict";
  const { byId, el, node, mark, division, diagram } = context;
  const refs = division.sources108;
  for (const a of document.querySelectorAll("[data-ref]")) {
    a.href = refs[a.dataset.ref];
    a.target = "_blank";
    a.rel = "noopener";
  }
  byId("state").src = window.usOriginFlags.NY;
  function showRow(target, ...kids) {
    const group = el("div", null, "flow");
    group.style.cssText = "margin:10px 0;--cols:" + kids.length;
    group.append(...kids);
    byId(target).append(group);
  }

  const letters = "ABCDEFGHIKLM";
  const ledger = [
    [
      "A",
      8,
      "Rochester",
      2,
      2,
      41,
      "On 8 September 1863, Rochester formed Company E of the 54th Regiment. It became the 8th Separate Company on 10 December 1880.",
    ],
    ["B", 34, "Geneva", 2, 2, 47, "Geneva formed its 34th Separate Company on 6 January 1880."],
    [
      "C",
      41,
      "Syracuse",
      2,
      3,
      54,
      "Syracuse’s Company D of the 51st Regiment was on the rolls by 1877. New York designated it the 41st Separate Company on 17 December 1881.",
    ],
    [
      "D",
      48,
      "Oswego",
      1,
      3,
      61,
      "The Oswego Guards organized on 19 July 1838. Company A of the 48th Regiment became the 29th Separate Company. In May 1892 it joined the 38th, formerly Company F of the same regiment, to form the 48th Separate Company.",
    ],
    ["E", 42, "Niagara Falls", 3, 1, 69, "Niagara Falls organized the 42nd Separate Company on 9 November 1885."],
    [
      "F",
      29,
      "Medina",
      3,
      1,
      77,
      "Medina organized its company on 28 December 1891 according to the 1917 regimental history. The 1898 state history uses 25 October 1892 for the 29th Separate Company. Oswego’s earlier 29th had already merged into the 48th by then.",
    ],
    [
      "G",
      50,
      "Rochester",
      0,
      0,
      84,
      "The 50th Separate Company mustered at Rochester on 6 June 1907. It supplied the Company G that went to Texas and then into the 108th. Tonawanda and Jamestown held the same letter at earlier dates.",
    ],
    [
      "H",
      1,
      "Rochester",
      3,
      2,
      90,
      "Rochester organized its 1st Separate Company on 11 June 1890. It served alongside two other Rochester line companies in 1916.",
    ],
    [
      "I",
      43,
      "Olean",
      1,
      1,
      101,
      "Olean organized its 43rd Separate Company on 17 March 1887. The later Ogdensburg company also used the letter I.",
    ],
    [
      "K",
      47,
      "Hornellsville",
      1,
      2,
      107,
      "The 47th Separate Company organized on 21 October 1891. The city’s name changed from Hornellsville to Hornell before the border mobilization.",
    ],
    [
      "L",
      30,
      "Elmira",
      1,
      3,
      113,
      "On 1 October 1874, Elmira formed Company D of the 110th Battalion. When the battalion disbanded, the company became the 30th Separate Company on 22 November 1878.",
    ],
    [
      "M",
      2,
      "Auburn",
      2,
      3,
      120,
      "Auburn formed the 2nd Separate Company in May 1881. Company M and the regimental Supply Company both came from Auburn in 1916.",
    ],
  ];
  const bn = ["", "1st", "2nd", "3rd"],
    hq = ["", "Niagara Falls", "Geneva", "Oswego"];
  const ord = (n) =>
    n +
    ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] && ![11, 12, 13].includes(n)
      ? { 1: "st", 2: "nd", 3: "rd" }[n % 10]
      : "th");
  const rosterPage = (page) => refs.wwi.split("#")[0] + "#page=" + page;
  const epoch = [
    "4th Brigade",
    "17 May 1898 · 3rd New York Volunteers",
    "22 Dec 1898 · New York National Guard",
    "1916 · Pharr, Texas",
    "1917 · 108th Infantry",
  ];
  const line = () => {
    const r = el("div", null, "track");
    byId("lines").append(r);
    return r;
  };
  const wartime = {
    info: "The wartime battalion continued as the 898th after World War II. The Army records it separately from the reconstituted regiment.",
    ref: refs.war2,
  };
  const co = (n, num = "", up = "") => mark(n, "co", num, up);
  byId("overview").append(
    node(co(26), "Oswego Guards", "Earliest named company", "19 July 1838", "#oswego", "card"),
    node(mark(45, "reg", 3), "3rd New York", "Volunteer Infantry", "27 April 1898", "#companies", "card"),
    node(
      division.markers.rgt,
      "108th Infantry Regiment",
      "New York Army National Guard",
      "Today · 2nd Battalion",
      "#current",
      "card",
    ),
  );
  byId("reunion").append(
    node(
      mark(45, "reg", 3),
      "3rd New York Infantry",
      "Rochester · State service",
      "30 March 1907",
      {
        info: "The 1st, 2nd and 3rd State Battalions combined into the 3rd Infantry under General Orders No. 14. The regiment established headquarters in Rochester.",
        ref: refs.wwi,
      },
      "card",
    ),
    node(
      mark(48, "reg", 3),
      "3rd New York Infantry",
      "Pharr, Texas · Border duty",
      "5 July – 5 October 1916",
      {
        info: "The 3rd served in the 3rd Brigade of the New York Division. Headquartered in Rochester, it mustered in and out of federal service at Camp Whitman.",
        ref: refs.pharr,
      },
      "card",
    ),
    node(
      division.markers["108-inf"],
      "108th Infantry",
      "54th Brigade · 27th Division",
      "1 October 1917",
      {
        info: "General Orders No. 9 placed the 108th alongside the 107th in the 54th Brigade at Camp Wadsworth, South Carolina. The 74th and 12th New York Infantry sent additional men.",
        ref: refs.wwi,
      },
      "card",
    ),
  );
  const origins = [
    [
      co(26),
      "Oswego Guards",
      "Oswego, New York",
      "19 July 1838",
      "Sidney S. Hurlbut became the company’s first captain at its organizing meeting. The company reorganized on 16 November 1841 to let its new members vote.",
      "osw",
    ],
    [
      mark(30, "co", "", "48", "art"),
      "Flank artillery",
      "48th Militia Rgt.",
      "8 Aug 1849",
      "The adjutant general reorganized the Guards as a flank artillery company and attached it to the 48th Regiment, 22nd Brigade, 6th Division of the New York State Militia.",
      "osw",
    ],
    [
      co(35, "A", "48"),
      "Company A",
      "48th Regiment",
      "By Dec 1863",
      "The 1885 state register records Hugh H. Herron’s service in Company A of the 48th Regiment from 15 December 1863. That company became the 29th Separate Company.",
      "oswA",
    ],
    [
      co(38, 29),
      "29th Separate",
      "Former Co. A",
      "1882",
      "New York’s December 1881 orders assigned the number 29 to Company A and 38 to Company F of the 48th Regiment.",
      "orders",
    ],
    [
      co(44, 48),
      "48th Separate",
      "29th and 38th unite",
      "May 1892",
      "The two Oswego companies combined. The 48th Separate Company furnished Company D of the 3rd New York Volunteers at Camp Black in 1898.",
      "wwi",
    ],
  ];
  for (const [src, name, sub, date, info, key] of origins)
    byId("earliest").append(node(src, name, sub, date, { title: name + " · " + sub, info, ref: refs[key] }));
  for (const [index, row] of ledger.entries()) {
    const [letter, num, town, muster, state, page, origin] = row;
    const home = town === "Hornellsville" ? "Hornell" : town;
    const group = 1 + Math.floor(index / 4),
      name = "Company " + letter;
    if (index % 4 === 0) byId("lines").append(el("h3", bn[group] + " Battalion · 108th Infantry", "heading"));
    if (letter === "G") {
      byId("lines").append(
        el(
          "p",
          "Three companies held the letter G. The Tonawanda and Jamestown lines left for other regiments. Rochester supplied G in World War I.",
          "break",
        ),
      );
      const old = line();
      const ton =
        "Tonawanda organized the 25th on 29 May 1891. Its men served as G in the volunteer regiment and then in the 1st State Battalion. On 30 March 1907 the company became K in the 74th Infantry.";
      const exit = node(
        co(45, "K", 74),
        "Company K · 74th Infantry",
        "Left the 3rd on 30 Mar 1907",
        "1907 · Tonawanda",
        { title: "Company K · 74th Infantry", info: ton, ref: refs.ton },
        "exit",
      );
      exit.style.gridColumn = "span 2";
      old.append(
        node(co(45, 25), "25th Separate", "Tonawanda · 1891", epoch[0], { info: ton, ref: refs.ton }),
        node(co(45, "G", 3), "Company G", "3rd Battalion", epoch[1], { info: ton, ref: refs.roster }),
        node(co(45, "G", 1), "1st Battalion", "G · Niagara Falls HQ", epoch[2], {
          title: "G · 1st State Battalion",
          info: ton,
          ref: refs.bns,
        }),
        exit,
      );
      const mid = line();
      const jam =
        "Jamestown’s company began in the 31st Brigade in 1875. It became the 4th Separate Company in 1877, then the 13th in 1882. It joined the 1st State Battalion as N in December 1898, temporarily held G in 1907 and went to the 65th as E.";
      const first = node(
        co(45, 13),
        "13th Separate · Jamestown, 1875",
        "Joined after the volunteer muster",
        "Dec 1898",
        { info: jam, ref: refs.jam },
      );
      first.style.gridColumn = "span 2";
      mid.append(
        first,
        node(co(45, "N", 1), "1st Battalion", "N · Niagara Falls HQ", epoch[2], {
          title: "N · 1st State Battalion",
          info: jam,
          ref: refs.bns,
        }),
        node(co(45, "G", 3), "G · 3rd Infantry", "30 Mar 1907", "Jamestown", { info: jam, ref: refs.jam }),
        node(
          co(45, "E", 65),
          "E · 65th Infantry",
          "10 June 1907",
          "Jamestown",
          { info: jam, ref: refs.jam },
          "exit",
        ),
      );
    }
    const r = line();
    r.id = "line-" + letter;
    const narrative =
      origin +
      (muster
        ? " At the May 1898 muster, " +
          name +
          " belonged to the " +
          bn[muster] +
          " Battalion. In December it joined the " +
          bn[state] +
          " State Battalion, headquartered at " +
          hq[state] +
          "."
        : "") +
      " In 1916, " +
      home +
      " was the home station for " +
      name +
      ", 3rd New York Infantry. It became " +
      name +
      " of the " +
      bn[group] +
      " Battalion, 108th Infantry, in 1917.";
    const detail = (title, ref) => ({ title, info: narrative, ref });
    const start = node(
      co(45, num),
      ord(num) + " Separate",
      town,
      letter === "G" ? "6 June 1907 · New company" : epoch[0],
      detail(
        ord(num) + " Separate Company · " + town,
        letter === "D" ? refs.osw : letter === "C" ? refs.syr : rosterPage(index < 2 ? 12 : index < 9 ? 13 : 14),
      ),
    );
    const firstRecord = [
      "E, 54th Regt. · 1863",
      "1880",
      "D, 51st Regt. · by 1877",
      "Guards · 1838",
      "1885",
      "1891–92",
      "",
      "1890",
      "1887",
      "1891",
      "D, 110th Bn. · 1874",
      "1881",
    ][index];
    if (firstRecord) start.querySelector("span").append(el("small", firstRecord, "start-year"));
    if (letter === "G") {
      start.style.gridColumn = "span 3";
      start.querySelector("b").textContent = "50th Separate Company · Rochester";
      start.querySelector("small").textContent = "New company mustered 6 June 1907";
    }
    r.append(start);
    if (muster)
      r.append(
        node(
          co(45, letter, 3),
          name,
          bn[muster] + " Battalion",
          epoch[1],
          detail(name + ", 3rd New York Volunteers", refs.roster),
        ),
        node(
          co(45, letter, state),
          bn[state] + " Battalion",
          letter + " · " + hq[state] + " HQ",
          epoch[2],
          detail(name + ", " + bn[state] + " State Battalion", refs.bns),
        ),
      );
    r.append(
      node(co(48, letter, 3), name, home, epoch[3], detail(name + ", 3rd New York Infantry", refs.pharr)),
      node(diagram(group + "-108-" + letter.toLowerCase()), name, bn[group] + " Battalion", epoch[4], {
        title: name + " · " + bn[group] + " Battalion, 108th Infantry",
        ref: rosterPage(page),
        diagram: true,
      }),
    );
  }
  for (const [k, name, station, page] of [
    ["hq", "Headquarters", "Rochester", 26],
    ["mg", "Machine Gun", "Rochester", 33],
    ["supply", "Supply", "Auburn", 22],
  ]) {
    byId("support").append(
      node(diagram("108-inf-" + k), name + " Company", station + " · 1916", "108th Infantry · 1917", {
        title: name + " Company · 108th Infantry",
        ref: rosterPage(page),
        diagram: true,
      }),
    );
  }
  for (const [town, x, y, date, ref] of [
    ["Auburn", "M", "I", "17 June 1922", "swap22"],
    ["Ogdensburg", "I", "M", "17 June 1922", "swap22"],
    ["Rochester", "A", "E", "1 May 1929", "swap29"],
    ["Watertown", "E", "A", "1 May 1929", "swap29"],
  ]) {
    const info = town + " kept the same station when Company " + x + " became Company " + y + ".";
    showRow(
      "exchanges",
      node(co(48, x, 108), "Company " + x, town, "Before " + date, { info, ref: refs[ref] }, "card"),
      node(co(48, y, 108), "Company " + y, town, date, { info, ref: refs[ref] }, "card"),
    );
  }
  const towns = [
    "Watertown",
    "Geneva",
    "Syracuse",
    "Oswego",
    "Rochester",
    "Medina",
    "Rochester",
    "Rochester",
    "Auburn",
    "Hornell",
    "Elmira",
    "Ogdensburg",
  ];
  for (let g = 0; g < 3; g++) {
    const block = el("div");
    block.append(el("h3", bn[g + 1] + " Battalion"), el("small", "1917 · World War II"));
    for (let i = g * 4; i < g * 4 + 4; i++) {
      const t = ledger[i][2].replace("Hornellsville", "Hornell");
      block.append(el("p", letters[i] + "   " + t + "  /  " + towns[i]));
    }
    byId("compare").append(block);
  }
  showRow(
    "split",
    node(mark(48, "bn", "2", 108), "Wartime 2nd Battalion", "108th Infantry", "Through 1946", wartime, "card"),
    node(
      mark(48, "bn", "898", "", "art"),
      "898th Antiaircraft Artillery Weapons Battalion",
      "Separate lineage",
      "17 Sep 1947",
      wartime,
      "card",
    ),
  );
  showRow(
    "split",
    node(null, "South-central New York", "Existing Guard units", "1947", null, "card"),
    node(
      mark(48, "bn", "2", 108),
      "New 2nd Battalion",
      "108th Infantry · 27th Division",
      "1947",
      {
        info: "The 1947 battalion drew on existing Guard organizations in south-central New York. The Army records the former battalion separately as the 898th.",
        ref: refs.neworg,
      },
      "card",
    ),
  );
  for (const [l, prior, num, out, city] of [
    ["L", 3, "3rd", "E", "Elmira"],
    ["F", 1, "1st", "F", "Walton"],
    ["I", 1, "1st", "G", "Oneonta"],
    ["", 1, "1st", "H", "Binghamton"],
  ]) {
    const title = l ? "Company " + l + ", " + num + " Infantry" : "2nd Battalion, 1st Infantry";
    const dest = l ? "Company " + out : "HQ, medical section and H";
    const info =
      city +
      " · The 1946 plan assigned " +
      (l ? title : "the 2nd Battalion, 1st Infantry, less Company F") +
      " to furnish " +
      dest +
      " in the new 2nd Battalion, 108th Infantry.";
    const detail = { info, ref: refs.neworg };
    showRow(
      "planned",
      node(
        l ? co(48, l, prior) : mark(48, "bn", "2", 1),
        title,
        l ? city : city + " · less Company F",
        "New York Guard",
        detail,
        "card",
      ),
      node(co(48, out, 108), dest, city, "Planned · 108th Infantry", detail, "card"),
    );
  }
  byId("now").append(
    node(
      division.markers.bn,
      "2nd Battalion",
      "27th Infantry Brigade Combat Team",
      "Utica, New York",
      { info: "The 2nd Battalion is the regiment’s only current battalion.", ref: refs.now },
      "card",
    ),
    node(
      division.markers.rgt,
      "108th Infantry Regiment",
      "New York Army National Guard",
      "Parent regiment",
      { info: "The Army lists the regiment under its historic designation, Third New York.", ref: refs.reg },
      "card",
    ),
  );
  for (const [l, station, det] of [
    ["HHC", "Utica"],
    ["A", "Geneseo", "Morrisonville"],
    ["B", "Cortlandt Manor"],
    ["C", "Gloversville", "Leeds"],
    ["D", "Ithaca"],
  ]) {
    const name = l === "HHC" ? "HHC" : "Company " + l;
    const item = node(co(50, l, 2), name, station, "2nd Battalion", {
      title: (l === "HHC" ? "Headquarters and Headquarters Company" : name) + " · 2-108",
      info: "Home station · " + station + ", New York." + (det ? " Detachment 1 is at " + det + "." : ""),
      ref: refs.now,
    });
    if (det) item.querySelector("span").append(el("small", "Det. 1 · " + det));
    byId("present").append(item);
  }
};
