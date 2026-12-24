(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const el = (tag, text) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };
  function link(label, url) {
    const a = el("a", label);
    a.href = url;
    return a;
  }
  function entry(list, name, value) {
    const row = el("div");
    row.append(el("dt", name), el("dd", String(value)));
    list.append(row);
  }
  const regiment = Number(document.body.dataset.regiment);
  const unit = window.newYork1775[regiment];
  const { ordinal, officers } = unit;
  const name = ordinal + " New York Regiment";
  const params = new URLSearchParams(location.search);
  // Later views of the 2nd–4th share the annual roster renderer.
  const requestedYear = Number(params.get("year"));
  const lastYear = regiment <= 2 ? 1783 : 1780;
  if (regiment !== 1 && Number.isInteger(requestedYear) && requestedYear >= 1776 && requestedYear <= lastYear) {
    params.set("state", "NY");
    params.set("unit", name);
    location.replace("regiment.html?" + params);
    return;
  }
  const year = regiment === 1 && /^17(7[5-9]|8[0-3])$/.test(params.get("year")) ? Number(params.get("year")) : 1775;
  const order = regiment === 1 ? params.get("order") : null;
  const early1779 = year === 1779 && (params.get("period") === "early" ||
    /^(january|february|march|april|may)-1779-/.test(order));
  const size = year === 1775 ? 75 : year <= 1778 || early1779 ? 90 : year <= 1780 ? 64 : 78;
  const count = size === 75 ? 10 : size === 90 ? 8 : 9;
  const annual = "../us-orders.html?era=american-revolution&year=" + year;
  const model = {
    75: { privates: 64, pairs: 3, officers: "1 captain, 2 lieutenants" },
    90: { privates: 76, pairs: 4, officers: "1 captain, 2 lieutenants, 1 ensign" },
    64: { privates: 53, pairs: 3, officers: "1 commander, 1 lieutenant, 1 ensign" },
    78: { privates: 64, pairs: 4, officers: "1 captain, 1 lieutenant, 1 ensign" }
  }[size];

  const summary = {
    1775: unit.intro + " The regiment had 758 authorized positions, with 750 in the companies and eight at headquarters.",
    1776: "McDougall’s regiment reorganized from ten companies to eight between 24 February and 21 May. This view shows the eight companies after the change.",
    1777: "On 26 January, Van Schaick’s Regiment and the 4th New York combined to form a new 1st New York Regiment with eight companies.",
    1778: "The 1st New York joined the New York Brigade in July. It retained eight companies through the end of the year.",
    1779: "On 30 May the regiment changed from eight companies to eight line companies and a light infantry company.",
    1780: "The regiment served in the Northern Department and rejoined the New York Brigade in August. It had eight line companies and a light infantry company.",
    1781: "On 1 January the 3rd New York merged into the 1st. The regiment retained eight line companies and one light infantry company.",
    1782: "The 1st New York retained nine companies. This view shows the staff arrangements from 23 April through 18 November.",
    1783: "New York retained two full regiments in January. The 1st New York went on furlough at Newburgh on 2 June and disbanded on 15 November."
  };
  document.title = name + " · " + year + " Home Station MTOE";
  $("summary").textContent = summary[year];
  $("annual").href = annual + "&state=NY#state-regiments";
  $("annual").textContent = "← New York units · " + year;
  $("board-title").textContent = "Home Station MTOE · " + year;
  if (regiment === 1) {
    for (let y = 1775; y <= 1783; y++) {
      const a = link(String(y), "?year=" + y);
      if (y === year) a.setAttribute("aria-current", "page");
      $("years").append(a);
    }
  } else {
    const select = el("select");
    select.setAttribute("aria-label", "View the same unit designation in another year");
    for (let y = 1775; y <= lastYear; y++) select.add(new Option(y, "?year=" + y));
    select.onchange = () => location.assign(select.value);
    document.querySelector(".top-nav").append(select);
    for (const other of Object.values(window.newYork1775)) {
      const a = link(other.ordinal + " NY", other.ordinal + "-new-york.html?year=1775");
      if (other === unit) a.setAttribute("aria-current", "page");
      $("years").append(a);
    }
  }
  if (year === 1779) {
    const toggle = link(early1779 ? "From 30 May · 9 companies" : "Before 30 May · 8 companies",
      early1779 ? "?year=1779" : "?year=1779&period=early");
    document.querySelector(".top-nav").append(toggle);
  }

  const strength = {75: 758, 64: 582, 90: year === 1776 ? null : 732, 78: year === 1781 ? 717 : null}[size];
  $("strength").textContent = count + " companies · " +
    (strength ? strength + " authorized" : (count * size) + " in the companies, plus staff");
  const roles = $("roles");
  $("company-title").textContent = "Each company · " + size + " personnel";
  entry(roles, "Officers", model.officers);
  if (size === 78) entry(roles, "First sergeant", 1);
  entry(roles, "Sergeants", model.pairs);
  entry(roles, "Corporals", model.pairs);
  entry(roles, "Musicians", "1 drummer, 1 fifer");
  entry(roles, "Privates", model.privates);
  $("company-note").textContent = {
    75: "The 4 August 1775 roster lists captains by seniority. The company numbers here follow that order. Select a company to see its three officers and 72 enlisted men.",
    90: "A lieutenant led each of the two platoons. Each platoon had two squads of 21 men, including a sergeant and a corporal.",
    64: "The three field officers each commanded a line company. Captains led the other five line companies and the light infantry company. Each officer counts once in the regiment’s strength.",
    78: "The light infantry company had the same authorized strength as a line company. It could serve separately from its regiment."
  }[size];

  const staff = $("staff");
  if (year === 1775) {
    for (const [rank, person] of unit.staff) entry(staff, rank, person || "Name unrecorded");
  } else {
    entry(staff, "Field officers", "Colonel, lieutenant colonel and major");
    if (size === 64) {
      entry(staff, "Additional duties", "Company officers served as adjutant, quartermaster and paymaster");
    } else if (year === 1782) {
      entry(staff, "Staff lieutenant", "Paymaster");
      entry(staff, "Additional duties", "Company officers handled recruiting, adjutant and quartermaster duties");
    } else {
      entry(staff, "Staff officers", "Adjutant, quartermaster and paymaster");
    }
    entry(staff, "Medical staff", "Surgeon and surgeon’s mate");
    entry(staff, "Senior enlisted staff", "Sergeant major and quartermaster sergeant");
    entry(staff, "Music", "Drum major and fife major");
    if (year === 1776) entry(staff, "Chaplain", "One per regiment from 28 June");
    if (size === 78) {
      const recruiter = year === 1781 ? "Lieutenant" : "Company officer";
      entry(staff, "Recruiting", recruiter + ", drummer and fifer");
    }
  }

  const companyList = $("companies");
  for (let i = 1; i <= count; i++) {
    const light = i === 9 && count === 9;
    const companyNumber = i + (["th", "st", "nd", "rd"][i] || "th");
    const title = light ? "Light Infantry Company" : companyNumber + " Company";
    const path = ordinal + "-new-york/ny" + regiment + "-" + size + "-" + (light ? "light" : i) + ".png";
    const a = link("", path);
    a.className = "company-card";
    a.setAttribute("aria-haspopup", "dialog");
    const img = el("img");
    img.src = path;
    img.width = img.height = 48;
    img.alt = "";
    const caption = el("div");
    caption.append(el("span", title));
    let description = title + " · " + year + ". ";
    if (year === 1775) {
      const [captain, first, second] = officers[i - 1];
      caption.append(el("small", "Capt. " + captain));
      description += "Captain " + captain + ", First Lieutenant " + first + " and Second Lieutenant " + second + ". ";
    } else {
      description += model.officers + ". ";
    }
    a.dataset.description = description + (size === 78 ? "One first sergeant, " : "") +
      model.pairs + " sergeants, " + model.pairs + " corporals, a drummer, a fifer and " + model.privates + " privates.";
    a.append(img, caption);
    const li = el("li");
    li.append(a);
    companyList.append(li);
  }

  const viewer = document.querySelector(".company-viewer");
  const diagram = viewer.querySelector("img");
  for (const card of document.querySelectorAll(".company-card, a.unit")) {
    card.addEventListener("click", event => {
      if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      viewer.setAttribute("aria-label", card.querySelector("div span")?.textContent || card.getAttribute("aria-label"));
      diagram.alt = card.dataset.description || card.getAttribute("aria-label");
      diagram.src = card.href;
      viewer.showModal();
    });
  }
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });

  $("lineage").textContent = year <= 1776
    ? unit.lineage
    : "The later 1st New York originated in the Albany regiment raised as the 2nd New York in 1775. The 1st retained eight companies until 30 May 1779, when it adopted the nine-company organization.";
  if (year === 1775) {
    $("notes").textContent = regiment === 1
      ? "The strength follows the New York establishment. The August roster leaves the chaplain’s name blank and lists an additional unnamed mate. The roster prints Captain Ledyard’s surname as Ledger."
      : "The New York establishment authorized one surgeon’s mate. The August roster has space for two mates and a chaplain but leaves all three names blank.";
  } else {
    $("notes").textContent = "The diagram shows authorized posts. The numbers identify company positions in the chart. Field returns report the men present at a particular date.";
  }
  const wright = "https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=";
  function source(label, href) {
    const item = el("li");
    item.append(link(label, href));
    $("sources").append(item);
  }
  if (year === 1775) {
    const roster = el("details");
    roster.id = "officers";
    roster.append(el("summary", "Company officers · 4 August 1775"));
    const list = el("ol");
    for (const [captain, first, second] of officers) {
      const item = el("li");
      item.append(el("strong", "Capt. " + captain), " · 1st Lt. " + first + " · 2nd Lt. " + second);
      list.append(item);
    }
    roster.append(list);
    $("sources").before(roster);
    source("New York Provincial Congress · Regimental roster, 4 August 1775, " + unit.rosterPages,
      "https://upload.wikimedia.org/wikipedia/commons/5/53/The_magazine_of_American_history_with_notes_and_queries_%28IA_magazineofamericv26stev%29.pdf#page=" + unit.rosterPage);
    source("The Huntington · Original broadside and order of rank", "https://www.huntington.org/collections/lib-111234");
    if (regiment === 1) source("New York military warrants · Captain Benjamin Ledyard", "https://brookenelson.com/genealogy/NYHistoricalManuscripts.pdf#page=120");
    source("Robert K. Wright Jr., The Continental Army · Table 1, New York", "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/revwar/contarmy/ca-01.htm#table1");
  } else {
    const chart = {90: [2,67], 64: [8,147], 78: [11,178]}[size];
    source("Robert K. Wright Jr., The Continental Army · Infantry organization, chart " + chart[0], wright + chart[1]);
    if (year >= 1782) source("The Continental Army · Staff changes and the 1783 consolidation", "https://historycarper.com/1982/05/01/the-continental-army-chapter-vii/4/");
  }
  source("U.S. Army Center of Military History · " + ordinal + " New York lineage", wright + (year <= 1776 ? unit.lineagePage : 267));
  if (year >= 1777) source("National Park Service · 1st New York Regiment", "https://www.nps.gov/york/learn/historyculture/1stnewyork.htm");

  // A field return and a home-station establishment describe different strengths.
  if (order) {
    const script = el("script");
    script.src = "rosters.js";
    script.onload = () => {
      const record = window.revolutionOrders.rosters.find(r => r.id === order && r.date.endsWith(String(year)));
      const group = record?.groups.find(g => g.units.some(row => row[2] === "NY-inf-reg-1"));
      if (!group) return;
      const [, detail, , page] = group.units.find(row => row[2] === "NY-inf-reg-1");
      const href = "../us-orders.html?order=" + encodeURIComponent(order);
      const note = $("return");
      note.hidden = false;
      note.append(link("← " + record.title + " · " + record.date, href),
        " · " + [group.parent, group.name, detail].filter(Boolean).join(" · "));
      if (location.protocol === "file:") {
        source(record.file + " · PDF page " + page,
          "file:///Y:/Wargaming/Force%20Structure/Nafziger/1700-1799/" + encodeURIComponent(record.file) + "#page=" + page);
      } else {
        source(record.file + " · PDF page " + page, href);
      }
    };
    document.head.append(script);
  }
})();
