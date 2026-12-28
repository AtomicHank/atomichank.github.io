"use strict";
window.koreaCharts = function ({ y, table, chart, summary, sources, related, el, link, diagram, branches }) {
  const root = "US%20Divisions/1953/";
  const sayen = "https://www.scribd.com/document/792423938/Army-Marine-Org-Appendix";

  if (table.battle === "Inchon") {
    summary.insertBefore(el("p", "", "Select a battalion marker to enlarge it or a company to see its organization. The diagrams show parent companies at authorized strength, with illustrative crew assignments. Actual landing parties varied with the mission and attachments."), sources);
    summary.insertBefore(el("p", "", "The rifle company had 228 men, including three 45-man rifle platoons. Each platoon had three 13-man squads, each with a squad leader and three four-man fire teams. The company had six .30-caliber light machine guns and three 60 mm mortars."), sources);
    summary.insertBefore(el("p", "", "The weapons company had 215 men. Its three platoons provided heavy machine guns, antitank and assault weapons, and 81 mm mortars. Headquarters and Service Company included a U.S. Navy medical platoon."), sources);
    sources.append(
      link("John Sayen · Marine company tables K-1013, K-1023 and K-1037, pp. 152–154", sayen),
      link("Marine company tables · PDF, pp. 152–154", "https://the-military-learning-library.343.s1.nabble.com/file/n310/Army-Marine_Org_Appendix.pdf#page=152"),
      link("1st Battalion, 5th Marines · Special action report", "https://www.thekwe.org/topics/reports/special_action/7oct50.pdf#page=1"),
      link("2nd Battalion, 5th Marines · Inchon and Seoul", "https://2ndbn5thmar.com/wp-content/uploads/2023/09/25inchon1950.pdf#page=2")
    );
    chart.classList.add("inchon-landing");
    for (const [i, section] of table.groups.entries()) {
      const beach = chart.children[i];
      const [place, regiment] = section.name.split(" · ");
      const objective = section.units[0][1];
      beach.querySelector("h3").replaceChildren(place, el("small", "", objective ? regiment + " · " + objective : regiment));
      const grid = branches(beach, i === 0 ? "companies" : "inchon-" + i);
      const buttons = beach.querySelectorAll(".us-unit");
      for (const [j, [name, , marker]] of section.units.entries()) {
        const id = marker.split("/").pop().replace(/\.png$/, "");
        const companyLetters = ["ABC", "DEF", "GHI"][Number(id[0]) - 1];
        const block = el("section", "wwii-branch");
        buttons[j].querySelector("span")?.remove();
        block.append(buttons[j]);
        function company(label, key) {
          diagram(block, {
            label, src: root + "Inchon/" + id + "-" + key + ".png",
            title: name + ", " + regiment + " · " + label,
            reference: ["Battle study", table.study]
          });
        }
        company("HQ and Service Company", "hq");
        for (const letter of companyLetters) company("Company " + letter + " · Rifle", letter.toLowerCase());
        company("Weapons Company", "wpns");
        grid.append(block);
      }
      beach.querySelector(".us-units").remove();
    }
    return;
  }

  // The Army tables describe the authorized structure. Division boards preserve
  // the equipment, attachments and numbering of two dated field examples.
  const early = y < 1952;
  const model = early ? {
    code: "2ID", name: "2nd Infantry Division", date: "20 November 1951",
    regiments: ["9th", "23rd", "38th"], tank: "72nd", aaa: "82nd",
    artillery: ["15th", "37th", "38th", "12th"], engineers: "2nd", medical: "2nd", ordnance: "702nd"
  } : {
    code: "40ID", name: "40th Infantry Division", date: "27 July 1953",
    regiments: ["160th", "223rd", "224th"], tank: "140th", aaa: "140th",
    artillery: ["143rd", "625th", "980th", "981st"], engineers: "578th", medical: "115th", ordnance: "740th"
  };
  const board = "US%20Divisions/" + model.code + "_Korea.html";
  const [command, regiment, battalion, artillery, support] = chart.children;
  const guide = el("p");
  guide.append("Select a company or battery to enlarge its diagram. The ",
    link(model.name + " chart", board), " supplies the unit names. ",
    y === 1952 ? "Regimental diagrams use the May 1952 organization. The division troops and artillery show the July 1953 roster for comparison. " :
    y === 1950 ? "The diagrams illustrate the November 1950 organization with examples from the division’s 1951 roster. " :
    "The division roster is dated " + model.date + ". ",
    "Field strengths varied. Some vehicle types, crews and support teams are illustrative.");
  summary.insertBefore(guide, sources);
  sources.append(
    link(model.name + " · Organization and sources", board + "#references"),
    link("John Sayen · Army and Marine organization tables, chapter 7 appendices", sayen),
    link("U.S. Army · The Organizational History of Field Artillery", "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo89275/pdf/GOVPUB-D114-PURL-gpo89275.pdf#page=211"),
    link("U.S. Army · Infantry division reconnaissance", "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/scouts_out.pdf#page=165"),
    link("7th Infantry Division · Medical service in Korea", "https://achh.army.mil/history/book-korea-kwuunithistories-7thinfantry-7thidsurg1951/"),
    early ? link("Army University Press · The Battle of Chipyong-ni, Annex B", "https://www.armyupress.army.mil/Portals/7/educational-services/staff-rides/2_The_2d_Infantry_Division_at_the_Battles_of_Wonju_and_Chipyong-ni_Readings_Exportable.pdf#page=42") :
      link("California State Military Museum · 40th Infantry Division roster", "https://militarymuseum.org/40thORBAT53.html")
  );
  const years = el("select");
  years.setAttribute("aria-label", "Korean War Home Station MTOE year");
  for (let year = 1950; year <= 1953; year++) years.add(new Option(year, year));
  years.value = y;
  years.onchange = () => location.assign("us-orders.html?era=korea&year=" + years.value + location.hash);
  related.append(years);
  for (const [title, id] of [["Infantry companies", "companies"], ["Tank companies", "korea-armor"], ["Artillery batteries", "korea-artillery"], ["Division troops", "korea-support"]]) {
    related.append(link(title + " ↓", "#" + id));
  }

  function branch(grid, heading, example, anchor, annual = false) {
    const block = el("section", "wwii-branch");
    block.append(el("h4", "", heading), link(example + " →", board + "#" + anchor));
    grid.append(block);
    return (label, key) => {
      const m27 = y === 1953 && /^[123]-\d+-[dhm]$/.test(key);
      const directory = annual || m27 ? "tables/" + y : model.code;
      const date = m27 ? "1953 authorization" : annual ? "May 1952" : model.date;
      diagram(block, {
        label, src: root + directory + "/" + key + ".png",
        title: example + " · " + label + " · " + date,
        reference: [annual ? "1953 chart" : "Division chart", board + "#card-" + key]
      });
    };
  }

  const commands = branches(command, "korea-armor", "Each infantry regiment had its own tank company in addition to the division’s tank battalion.");
  const jumps = [["Headquarters", "korea-hq"], ["Infantry companies", "companies"], ["Tank companies", "korea-tanks"], ["Reconnaissance", "korea-hq"]];
  command.querySelectorAll(".us-unit").forEach((button, i) => {
    const row = el("div", "wwii-command");
    const [label, id] = jumps[i];
    button.replaceWith(row);
    row.append(button, link(label + " ↓", "#" + id));
  });
  const headquarters = branch(commands, "Headquarters", model.name, "unit-hqco");
  commands.lastElementChild.id = "korea-hq";
  headquarters("Headquarters Company", "hqco-hqco");
  if (y === 1950) {
    const strength = "https://history.army.mil/portals/143/Images/Publications/catalog/20-4.pdf#page=147";
    diagram(commands.lastElementChild, {
      label: "HQ Medical Detachment", src: root + "tables/1950/hq-med.png",
      title: "2nd Division · HQ Medical Detachment · 14 authorized personnel",
      reference: ["Strength table", strength]
    });
    sources.append(link("U.S. Army · Ebb and Flow, 2nd Division strengths, 1 December 1950", strength));
  }
  headquarters("Reconnaissance Company", "recon-recon");
  headquarters("Signal Company", "sig-sig");
  const tankID = parseInt(model.tank, 10) + "-tank";
  const armor = branch(commands, "Tank battalion", model.tank + " Tank Battalion", "unit-" + tankID);
  commands.lastElementChild.id = "korea-tanks";
  armor("HQ and Service Company", tankID + "-hq");
  for (const letter of "ABC") armor("Company " + letter, tankID + "-" + letter.toLowerCase());
  const troops = branch(commands, "Division troops", model.name, "troops");
  troops("Military Police Company", "mp-mp");
  troops("Replacement Company", "repl-repl");
  troops("Division Band", "band-band");
  const intelligence = branch(commands, "Intelligence", model.name, "unit-cic");
  intelligence("Counterintelligence Corps Detachment", "cic-cic");
  if (!early) intelligence("507th Military Intelligence Service Platoon · Attached", "mis-mis");

  const detail = early ?
    "Each rifle company had 211 men. Each rifle platoon had three nine-man rifle squads and a nine-man weapons squad." :
    y === 1952 ? "The May table authorized 204 men in a rifle company. A bazooka team joined platoon headquarters and the weapons squad gained a second light machine gun." :
    "The April table authorized 197 men in a rifle company and two Browning automatic rifles in each rifle squad.";
  const infantry = branches(battalion, "companies", detail + " Companies D, H and M supplied the battalions’ heavy weapons." +
    (y === 1953 ? " Their diagrams show the authorized four 105 mm M27 recoilless rifles. Only some units received them." : ""));
  const choice = el("label", "wwii-example");
  const select = el("select");
  for (const unit of model.regiments) select.add(new Option(unit + " Infantry", unit));
  choice.append("Infantry regiment ", select);
  infantry.before(choice);
  regiment.append(link("Regimental and battalion companies ↓", "#companies"));
  function showRegiment() {
    infantry.replaceChildren();
    const number = parseInt(select.value, 10);
    const id = number + "-inf";
    const reg = branch(infantry, "Regimental companies", select.value + " Infantry", id, y === 1952);
    reg("Headquarters Company", id + "-hq");
    reg("Tank Company", id + "-tank");
    reg("Heavy Mortar Company", id + "-mortar");
    reg("Medical Company", id + "-med");
    reg("Service Company", id + "-svc");
    ["ABCD", "EFGH", "IKLM"].forEach((letters, i) => {
      const bn = (i + 1) + "-" + number;
      const company = branch(infantry, ["1st", "2nd", "3rd"][i] + " Battalion", bn + " Infantry", bn, y === 1952);
      company("Headquarters Company", bn + "-hq");
      for (const letter of letters) {
        company("Company " + letter + (letter === letters[3] ? " · Heavy weapons" : " · Rifle"), bn + "-" + letter.toLowerCase());
      }
    });
  }
  select.onchange = showRegiment;
  showRegiment();

  const guns = branches(artillery, "korea-artillery", "Each howitzer battalion had three firing batteries with six guns apiece. The antiaircraft battalion paired M19 twin 40 mm guns with M16 half-tracks.");
  const hq = el("div", "wwii-artillery-hq");
  guns.before(hq);
  branch(hq, "Division artillery", model.name + " Artillery", "artillery")("Headquarters Battery", "artillery-hq");
  for (const [i, number] of model.artillery.entries()) {
    const id = parseInt(number, 10) + "-fa";
    const caliber = i === 3 ? "155 mm" : "105 mm";
    const battery = branch(guns, caliber + " howitzers", number + " Field Artillery", id);
    battery("Headquarters Battery", id + "-hq");
    for (const letter of "ABC") battery("Battery " + letter, id + "-" + letter.toLowerCase());
    battery("Service Battery", id + "-svc");
  }
  const airDefense = el("div", "wwii-artillery-hq");
  guns.after(airDefense);
  const aaa = branch(airDefense, "Air defense", model.aaa + " Antiaircraft Artillery", "aaa");
  aaa("Headquarters Battery", "aaa-hq");
  for (const letter of "ABCD") aaa("Battery " + letter, "aaa-" + letter.toLowerCase());

  const services = branches(support, "korea-support", "The medical battalion operated the division’s ambulances and clearing stations. Each regiment also had a medical company.");
  const engineers = branch(services, "Engineer battalion", model.engineers + " Engineers", "unit-engineer");
  engineers("HQ and Service Company", "engineer-hq");
  for (const letter of "ABCD") engineers("Company " + letter, "engineer-" + letter.toLowerCase());
  const medical = branch(services, "Medical battalion", model.medical + " Medical Battalion", "unit-medical");
  medical("Headquarters Company", "medical-hq");
  medical("Ambulance Company", "medical-amb");
  medical("Clearing Company", "medical-clr");
  const ord = branch(services, "Maintenance", model.ordnance + " Ordnance", "unit-ord");
  if (early) ord("Ordnance Maintenance Company", "ord-ord");
  else {
    ord("Headquarters Detachment", "ord-hq");
    ord("Company A", "ord-a");
    ord("Company B", "ord-b");
  }
  const trains = branch(services, "Supply and transport", "Division Trains", "unit-trains");
  trains("Support functions", "trains-hq");
  trains("Quartermaster Company", "qm-qm");
};
