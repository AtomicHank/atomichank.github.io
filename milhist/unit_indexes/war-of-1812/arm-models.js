// U.S. wartime company and troop establishments. Dated field returns take priority.
(() => {
  "use strict";
  const statute = (label, volume, page, anchor = "") => [label,
    "https://www.govinfo.gov/content/pkg/STATUTE-" + volume + "/pdf/STATUTE-" + volume + "-Pg" + page + ".pdf" + anchor];
  const militia = statute("Militia Act of 8 May 1792 · § 4, artillery companies and troops of horse", 1, "271", "#page=2");
  const ny = ["New York adjutant general · Militia establishments of 1786 and 1809, pp. 123–124",
    "https://museum.dmna.ny.gov/application/files/7415/8014/9743/AG_Report_1883.pdf#page=123"];
  const artillerists = ["Act of 16 March 1802 · § 2, Regiment of Artillerists",
    "https://www.historicforrest.com/HistoricFortNorfolk/fortNorfolkDocuments/1802/chapterIX1802.html"];
  const mounted = statute("Act of 24 February 1812 · § 2, saddlers and farriers for mounted light artillery", 2, "685");
  const cadets = statute("Act of 29 April 1812 · § 3, cadet companies and training", 2, "720");
  const drivers = statute("Act of 16 May 1812 · § 6, light artillery drivers", 2, "735");
  const dragoons = statute("Act of 26 June 1812 · §§ 3–4, organization of each dragoon troop", 2, "764-2");
  const changes = statute("Act of 20 January 1813 · §§ 2–3, third lieutenants and additional sergeants", 2, "791-2");
  const artilleryTable = ["U.S. Army Center of Military History · The Organizational History of Field Artillery, table 3",
    "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo89275/pdf/GOVPUB-D114-PURL-gpo89275.pdf#page=49"];
  const regular = {Captain:1, "First lieutenant":1, "Second lieutenant":1};

  function chart(title, roles, description, sources) {
    const total = Object.values(roles).reduce((sum, n) => sum + n, 0);
    return {title, roles, total, description, sources};
  }

  function localModel(arm) {
    const cavalry = arm === "cav";
    const roles = cavalry ?
      {Captain:1, Lieutenants:2, Cornet:1, Sergeants:4, Corporals:4, Saddler:1, Farrier:1, Trumpeter:1, Privates:40} :
      {Captain:1, Lieutenants:2, Sergeants:4, Corporals:4, Gunners:6, Bombardiers:6, Drummer:1, Fifer:1, Matrosses:32};
    const strength = cavalry ? "40 troopers" : "32 matrosses, the men who assisted the gunners";
    return chart(cavalry ? "Illustrative militia troop" : "Illustrative militia artillery company", roles,
      "The 1792 Militia Act lists officers and specialists but leaves the number of privates open. " +
      "This example uses " + strength + " from New York’s 1786 plan. State and volunteer units varied.", [militia, ny]);
  }

  function model(year, code, arm, key = "", name = "") {
    if (arm !== "art" && arm !== "cav") return null;
    if (code !== "US") return localModel(arm);
    const army = window.regulars1812.sources;
    const expanded = year >= 1813;
    const extra = expanded ? {"Third lieutenant":1} : {};
    const sergeants = expanded ? 5 : 4;
    const added = expanded ? " The January 1813 act added one third lieutenant and one sergeant." : "";
    key = key.replace(/^US:/, "");
    // Both old and consolidated designations appear in 1814. The marker or
    // the field record can identify a numbered unit even in a later return.
    if (arm === "cav") {
      const old = /^cav-(?:reg|co|det)-[12]$/.test(key) || /^(?:1st|2nd)\b/i.test(name);
      if (year >= 1814 && !old) {
        return chart("Consolidated light dragoon troop",
          {...regular, "Third lieutenant":1, Cornet:1, Sergeants:5, Corporals:8, "Riding master":1,
            "Master of the sword":1, "Trumpeters or buglers":2, Farrier:1, Blacksmith:1, Saddler:1, Privates:96},
          "The act of 30 March 1814 combined the two dragoon regiments. Each of the eight troops had its own riding master, sword instructor and three tradesmen.",
          [army[4]]);
      }
      return chart("Light dragoon troop",
        {...regular, ...extra, Cornet:1, Sergeants:sergeants, Corporals:6, Musicians:2, "Master of the sword":1,
          Saddler:1, Farrier:1, Blacksmith:1, Privates:64},
        "The June 1812 act set one troop organization for both numbered regiments." + added +
        (year === 1814 ? " This chart shows the troop before consolidation." : ""),
        [dragoons, ...(expanded ? [changes] : [])]);
    }

    const light = key === "art-reg" || /\blight artillery\b/i.test(name);
    const regiment = /^art-(?:reg|det)-([123])$/.exec(key)?.[1] ||
      /^(1|2|3)(?:st|nd|rd)\b.*artillery/i.exec(name)?.[1];
    if (!light && !regiment && year >= 1814) {
      return chart("Corps of Artillery company",
        {Captain:1, "First lieutenant":1, "Second lieutenants":2, "Third lieutenant":1, Sergeants:5,
          "Quartermaster sergeant":1, Corporals:8, Musicians:4, Privates:100},
        "The March 1814 plan assigned one of the two second lieutenants to manage ordnance. " +
        "A field company could serve six pieces in two groups of three. Actual batteries varied in size.",
        [army[4], army[5], artilleryTable]);
    }

    // The earlier statutes list two cadets per company. As on the infantry
    // pages, show the field complement separately from those training posts.
    const roles = {...regular, ...extra, Sergeants:sergeants, Corporals:4, Artificers:8};
    const refs = [artilleryTable, cadets, ...(expanded ? [changes] : [])];
    const note = added + " The total excludes two cadet positions in the original establishment.";
    if (light) {
      return chart("Light artillery company", {...roles, Musicians:2, Drivers:12, Matrosses:58},
        "The May 1812 act provided twelve drivers who served in the ranks when dismounted. " +
        "Mounted companies also received a saddler and a farrier." + note, [army[1], drivers, mounted, ...refs]);
    }
    if (regiment === "2" || regiment === "3") {
      return chart("Artillery company · 2nd and 3rd regiments", {...roles, Musicians:2, Privates:72},
        "The January 1812 act assigned twenty companies to each new artillery regiment. The chart divides the regimental totals equally among them." + note,
        [army[2], ...refs]);
    }
    return chart("Artillery company · 1st Regiment", {...roles, Musicians:4, Privates:56},
      (regiment ? "The Regiment of Artillerists became the 1st Artillery in 1812." :
        "The return leaves the regiment unspecified. This example uses the 1st Artillery establishment.") + note,
      [artillerists, army[5], ...refs]);
  }
  window.armModels1812 = {model};
})();
