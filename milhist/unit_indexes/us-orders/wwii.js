// Early annual diagrams and late-war examples use the same company keys.
// The 1st Division board provides the unit names and comparison links.
"use strict";
window.wwiiCharts = function ({ y, table, chart, summary, sources, related, el, link, diagram, branches }) {
  const divisions = "US%20Divisions/";
  const board = divisions + "1ID_WWII.html#";
  if (table.battle === "Normandy") {
    summary.insertBefore(el("p", "", "Select a regiment to see its battalions and companies, or a division for the full chart. The charts show wartime organization. Attachments on 6 June varied."), sources);
    for (const [i, section] of table.groups.entries()) {
      const buttons = chart.children[i].querySelectorAll(".us-unit");
      for (const [j, [regiment, division, marker]] of section.units.entries()) {
        const target = marker.match(/\/(\d+ID)\/units\/(\d+-inf)\.png$/);
        if (!target) continue;
        const [, unit, id] = target;
        const page = divisions + unit + "_WWII.html";
        const row = el("div", "wwii-assault");
        const button = buttons[j];
        button.replaceWith(row);
        button.setAttribute("aria-label", "Enlarge " + regiment + " marker");
        button.replaceChildren(button.querySelector("img"));
        row.append(button, link(regiment, page + "#" + id), link(division, page));
      }
    }
    return;
  }

  const early = y <= 1942;
  const first = y === 1941;
  const dated = y < 1944;
  const army = "https://www.generalstaff.org/NAF/Pt_I_";
  const tables = army + (first ? "1939-1940/" : early ? "1941-1942/" : "1943-1945/");
  const regiments = {1941:"940uqie",1942:"942uqig",1943:"943uqie",1944:"944uqib",1945:"944uqib"};
  const infantry = {1941:"940uqii",1942:"942uqii",1943:"943uqii",1944:"944uqie",1945:"944uqie"};
  const artillery = first ? "940uqbe" : early ? "942uqbx" : "943uqar";
  const antiTank = tables + "940uqba.pdf";
  const transport = "https://www.ibiblio.org/hyperwar/USA/ref/FM/PDFs/FM10-10.PDF#page=119";
  if (dated) {
    const [chartId, image, rifle, weapons, medium] = {
      1941: [12, "c6f3", "940uqik", "940uqil", "940uqax"],
      1942: [15, "c6f12", "942uqik", "942uqil", "942uqce"],
      1943: [19, "c7f2", "943uqim", "943uqiq", "943uqam"]
    }[y];
    sources.append(
      link("U.S. Army Center of Military History · Wilson, chart " + chartId + " · Unit strengths",
        "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/m-f/images/" + image + ".jpg"),
      link("Nafziger Collection · Rifle company", tables + rifle + ".pdf"),
      link("Nafziger Collection · Heavy weapons company", tables + weapons + ".pdf"),
      link("Nafziger Collection · Medium field artillery battalion", tables + medium + ".pdf")
    );
    sources.append(
      link("U.S. Army · Scouts Out! · Infantry division reconnaissance",
        "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/scouts_out.pdf#page=123"),
      link("U.S. Army · The Corps of Engineers, Troops and Equipment",
        "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/C%20Pdf/corps-troops-and-equipment.pdf#page=" + (early ? 156 : 243))
    );
    if (!first) sources.append(
      link("Nafziger Collection · Division troops and equipment", tables + (early ? "942uqia" : "943uqia") + ".pdf"),
      link("Nafziger Collection · Regimental cannon company", tables + (early ? "942uqih" : "943uqig") + ".pdf")
    );
    if (y === 1942) sources.append(
      link("T/O 2-67 · Mechanized reconnaissance troop", tables + "942uqan.pdf"),
      link("War Department · 75 mm and 105 mm howitzer motor carriages", "https://www.90thidpg.us/Reference/Manuals/Standard%20Ordnance%20Items%20Catalog%2C%201944%2C%20Vol%201.pdf#page=49")
    );
    if (y === 1943) sources.append(link("110th Medical Battalion · 1944 comparison", "https://losthistory.net/dvrbs/110th/110thMedBnTxt13.htm"));
  }
  sources.append(
    link("Nafziger Collection · Infantry regiment", tables + regiments[y] + ".pdf"),
    link("Nafziger Collection · Infantry battalion", tables + infantry[y] + ".pdf"),
    link("Nafziger Collection · Light field artillery battalion", tables + artillery + ".pdf"),
    link("War Department · Engineer Troops, FM 5-5", "https://www.ibiblio.org/hyperwar/USA/ref/FM/PDFs/FM5-5.PDF#page=56"),
    link("WWII US Medical Research Centre · Medical battalion", "https://www.med-dept.com/articles/the-ww2-medical-battalion-infantry-division/")
  );
  if (first) sources.append(
    link("Army Medical Department · Prewar medical battalion", "https://achh.army.mil/history/book-wwii-thetechnicalservices-thetechnicalse-chapter25/"),
    link("Nafziger Collection · 75 mm antitank battery", antiTank),
    link("Rifle company · 1 October 1940 · T/O 7-17, appendix 4.6", "https://the-military-learning-library.343.s1.nabble.com/file/n310/Army-Marine_Org_Appendix.pdf#page=38")
  );
  if (early) sources.append(link("War Department · Quartermaster Service, FM 10-10, paragraph 135", transport));

  const [command, regiment, guns, services] = chart.children;
  summary.insertBefore(el("p", "", "Select a company or battery to enlarge its diagram. Unit names come from the 1st Infantry Division. " +
    (dated ? "The " + y + " diagrams use the Army’s authorized organization. " : "") +
    "Field strengths varied. The diagrams illustrate vehicle types, crews and the distribution of support personnel."), sources);
  const jumps = [["Infantry companies", "companies"], ["Artillery batteries", "wwii-artillery"], ["Division troops", "wwii-support"]];
  for (const [label, target] of jumps) related.append(link(label + " ↓", "#" + target));

  // Keep the existing unit symbols as enlargement buttons. Provide separate
  // targets for moving from the division overview to its subordinate units.
  const jumpTargets = [["Headquarters", "wwii-hq"], ["Companies", "companies"], ["Troop", "wwii-hq"], ["Companies", "wwii-engineers"]];
  command.querySelectorAll(".us-unit").forEach((button, i) => {
    const [label, target] = jumpTargets[i];
    const row = el("div", "wwii-command");
    button.replaceWith(row);
    row.append(button, link(label + " ↓", "#" + target));
  });

  function branch(grid, name, example, anchor, id) {
    const block = el("section", "wwii-branch");
    if (id) block.id = id;
    block.append(el("h4", "", name), link(example + (dated ? " · 1944–45" : "") + " →", board + anchor));
    grid.append(block);
    return (label, key) => {
      const yearTable = dated && !(y === 1942 && (key === "qm-qm" || key === "ord-ord"));
      const src = divisions + "1945/" + (yearTable ? "tables/" + y : "1ID") + "/" + key + ".png";
      // The 75 mm battery and the two early supply companies no longer
      // existed on the late-war board. Compare their parent units instead.
      const target = yearTable && ["5-fa-at", "qm-hq", "qm-truck"].includes(key) ? anchor : "card-" + key;
      const title = example + " · " + label + " · " + (yearTable ? y + " table" : "1944–45 example");
      diagram(block, {
        label, src, title, note: dated && !yearTable ? "1944–45 example" : "",
        reference: [yearTable ? "1944–45 chart" : "Division chart", board + target]
      });
    };
  }

  const rifle = {
    1941: "A rifle company has 223 men. Each rifle platoon includes a separate eight-man automatic rifle squad.",
    1942: "A rifle company has 198 men. Each rifle squad now includes an automatic rifleman.",
    1943: "A rifle company has 193 men. Each of its three rifle platoons has 41 men."
  };
  const battalions = branches(regiment, "companies",
    "Each battalion has three rifle companies and one heavy weapons company. " +
    (dated ? rifle[y] + " " : "") + "The heavy weapons company has " +
    (first ? "four" : "six") + " 81 mm mortars." +
    (y === 1942 ? " The cannon company has six 75 mm and two 105 mm self-propelled howitzers." :
      first ? "" : " The cannon company has six towed 105 mm howitzers."));
  const pick = el("label", "wwii-example");
  const select = el("select");
  for (const number of [16, 18, 26]) select.add(new Option(number + "th Infantry", number));
  pick.append("Infantry regiment ", select);
  battalions.before(pick);
  function showRegiment() {
    battalions.replaceChildren();
    const number = select.value;
    const name = number + "th Infantry";
    const id = number + "-inf";
    const staff = branch(battalions, "Regimental companies", name, id);
    staff(y === 1942 ? "Headquarters Company and Band" : "Headquarters Company", id + "-hq");
    staff("Service Company", id + "-svc");
    staff("Antitank Company · " + (early ? "37 mm" : "57 mm"), id + "-at");
    if (!first) staff("Cannon Company · " + (early ? "75 and 105 mm" : "105 mm"), id + "-cannon");
    ["ABCD", "EFGH", "IKLM"].forEach((letters, i) => {
      const bn = (i + 1) + "-" + number;
      const company = branch(battalions, ["1st", "2nd", "3rd"][i] + " Battalion", bn + " Infantry", bn);
      company(early ? "Headquarters Detachment" : "Headquarters Company", bn + "-hq");
      for (const letter of letters) {
        company("Company " + letter + (letter === letters[3] ? " · Heavy weapons" : " · Rifle"), bn + "-" + letter.toLowerCase());
      }
    });
  }
  select.onchange = showRegiment;
  showRegiment();

  const batteries = branches(guns, "wwii-artillery", "Each howitzer battery has four pieces. " +
    (first ? "The composite battalion combines two 155 mm batteries with a 75 mm antitank battery." :
      "Three light battalions support the infantry regiments. One medium battalion provides general support."));
  const hq = el("div", "wwii-artillery-hq");
  batteries.before(hq);
  branch(hq, "Division artillery", "1st Division Artillery", "artillery")("Headquarters Battery", "artillery-hq");
  for (const [i, number] of ["7th", "32nd", "33rd", "5th"].entries()) {
    const medium = i === 3;
    const id = parseInt(number, 10) + "-fa";
    const battery = branch(batteries, medium ? (first ? "Composite battalion" : "Medium battalion") :
      "Light battalion " + (i + 1), number + " Field Artillery", id);
    battery("Headquarters Battery", id + "-hq");
    for (const letter of (medium && first ? "AB" : "ABC")) {
      battery("Battery " + letter + (medium ? " · 155 mm" : " · 105 mm"), id + "-" + letter.toLowerCase());
    }
    if (medium && first) battery("Antitank Battery · 75 mm", id + "-at");
    battery(first ? "Service and Ammunition Battery" : "Service Battery", id + "-svc");
  }

  const support = branches(services, "wwii-support", early ?
    "The quartermaster battalion included a headquarters company and a truck company." +
      (first ? "" : " The two company diagrams show the organization before the Army reduced the battalion to a company and formed a separate ordnance light maintenance company in 1942.") :
    "Three medical collecting companies bring casualties to the clearing company. Engineers provide bridging, demolition and field construction.");
  const headquarters = branch(support, "Headquarters and troops", "1st Division troops", "troops", "wwii-hq");
  headquarters(first ? "Headquarters and MP Company" : "Headquarters Company", "hqco-hqco");
  if (!first) headquarters("Military Police Platoon", "mp-mp");
  headquarters("Reconnaissance Troop", "recon-recon");
  headquarters("Signal Company", "sig-sig");
  const engineer = branch(support, "Engineer battalion", "1st Engineers", "unit-engineer", "wwii-engineers");
  engineer("Headquarters and Service Company", "engineer-hq");
  for (const letter of "ABC") engineer("Company " + letter, "engineer-" + letter.toLowerCase());
  const medical = branch(support, "Medical battalion", "1st Medical Battalion", "unit-medical");
  medical("Headquarters Detachment", "medical-hq");
  for (const letter of "ABC") medical("Company " + letter + " · Collecting", "medical-" + letter.toLowerCase());
  medical("Company D · Clearing", "medical-d");
  const supply = branch(support, early ? "Quartermaster battalion" : "Special troops and services", "1st Division services", early ? "unit-qm" : "unit-special");
  if (early) {
    supply("Headquarters Company", "qm-hq");
    supply("Truck Company", "qm-truck");
  }
  if (!early) supply("Special Troops Headquarters", "special-hq");
  if (!first) {
    supply(early ? "Later Quartermaster Company" : "Quartermaster Company", "qm-qm");
    supply((early ? "Later " : "") + "Ordnance Light Maintenance Company", "ord-ord");
  }
  if (!dated) {
    supply("Division Band", "band-band");
    supply("Counterintelligence Corps Detachment", "cic-cic");
  }
  if (dated) {
    const notes = {
      1941: "Medical and quartermaster company strengths are estimates. The truck company shows the 40-truck option in FM 10-10.",
      1942: "The M3A1 scout car represents the light armored car allowance. The two later supply examples illustrate the reorganization. Quartermaster crew sizes are estimates.",
      1943: "The medical companies use a 1944 breakdown consistent with the division’s 465-person medical battalion. The division table lists 30 ambulances."
    };
    services.append(el("p", "wwii-description", "The engineer companies show representative teams. " + notes[y]));
  }
};
