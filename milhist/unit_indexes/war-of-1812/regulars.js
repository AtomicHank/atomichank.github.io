// Annual designations, not a simultaneous muster. Keep the 1814 renumberings
// under the same numeric keys used in the dated field returns.
window.regulars1812 = (() => {
  "use strict";

  const sources = [
    ["U.S. Army Center of Military History, Infantry, Part I, Regular Army, pp. 13–16",
      "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/in/infantry.htm#:~:text=Aside%20from%20the%20augmentation"],
    ["Act of 12 April 1808, § 2, original riflemen, light artillery and light dragoons",
      "https://www.govinfo.gov/content/pkg/STATUTE-2/pdf/STATUTE-2-Pg481-3.pdf#page=2"],
    ["Act of 11 January 1812, §§ 1–2, additional artillery and light dragoons",
      "https://www.govinfo.gov/content/pkg/STATUTE-2/pdf/STATUTE-2-Pg671.pdf"],
    ["Act of 10 February 1814, §§ 1–5, regiments of riflemen",
      "https://www.govinfo.gov/content/pkg/STATUTE-3/pdf/STATUTE-3-Pg96-2.pdf#page=2"],
    ["Act of 30 March 1814, §§ 1–5, consolidation of artillery and light dragoons",
      "https://www.govinfo.gov/content/pkg/STATUTE-3/pdf/STATUTE-3-Pg113-3.pdf"],
    ["U.S. Army Center of Military History, The Organizational History of Field Artillery, pp. 25–26",
      "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo89275/pdf/GOVPUB-D114-PURL-gpo89275.pdf#page=45"],
    ["U.S. Army, History of Engineer Troops in the United States Army, 1775–1901",
      "https://www.govinfo.gov/content/pkg/GOVPUB-W-PURL-gpo255975/pdf/GOVPUB-W-PURL-gpo255975.pdf#page=6"]
  ];
  const units = [];
  function ordinal(n) {
    const suffix = n >= 11 && n <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th";
    return n + suffix;
  }

  // Follow the numbered regiments raised, including only nineteen of the
  // twenty additional infantry regiments Congress authorized in January 1813.
  const infantry = [
    [1, 2, 1812, "One of the two infantry regiments the Army retained in 1802."],
    [3, 7, 1812, "Congress added five regular infantry regiments in April 1808."],
    [8, 17, 1812, "The January 1812 plan called for two battalions of nine companies. In June, Congress replaced that plan with ten companies per regiment."],
    [18, 25, 1812, "Congress expanded the line to twenty-five infantry regiments in June 1812, each with ten companies."],
    [26, 44, 1813, "The Army raised this regiment in 1813 for one year of service. Congress later authorized longer enlistments."],
    [45, 48, 1814, "One of four infantry regiments added in 1814."]
  ];
  const changes = {
    17: "In 1814 the Army combined the 17th, 19th, 26th and 27th into a new 17th and 19th.",
    19: "In 1814 the Army combined the 17th, 19th, 26th and 27th into a new 17th and 19th.",
    26: "The original 26th joined the 1814 consolidation into the 17th and 19th. The 48th then took the number 26.",
    27: "The original 27th joined the 1814 consolidation into the 17th and 19th. The 47th then took the number 27.",
    47: "The Army redesignated this regiment as the 27th Infantry later that year.",
    48: "The Army redesignated this regiment as the 26th Infantry later that year."
  };
  for (const [low, high, first, history] of infantry) {
    for (let n = low; n <= high; n++) {
      const title = ordinal(n) + " U.S. Infantry Regiment";
      const detail = changes[n] ? history + " " + changes[n] : history;
      units.push([first, n > 46 ? 1814 : 1815, title, "Infantry", detail, "inf-reg-" + n, 0]);
    }
  }

  units.push(
    [1812, 1813, "U.S. Regiment of Riflemen", "Riflemen",
      "Congress authorized ten companies in 1808. This was the Army’s only regular rifle regiment through 1813.", "light-reg-1", 1],
    [1814, 1815, "1st U.S. Regiment of Riflemen", "Riflemen",
      "The Army numbered the original regiment first when it expanded the rifle arm in 1814. Congress increased its companies to ninety privates each.", "light-reg-1", 3]
  );
  for (let n = 2; n <= 4; n++) {
    units.push([1814, 1815, ordinal(n) + " U.S. Regiment of Riflemen", "Riflemen",
      "Congress authorized three additional rifle regiments in February 1814. Each had ten companies of ninety privates plus officers, noncommissioned officers and musicians.",
      "light-reg-" + n, 3]);
  }

  units.push(
    [1812, 1814, "1st U.S. Regiment of Light Dragoons", "Light dragoons",
      "The original regiment had eight troops. In March 1814 Congress ordered the two dragoon regiments to combine.", "cav-reg-1", 1],
    [1812, 1814, "2nd U.S. Regiment of Light Dragoons", "Light dragoons",
      "The second regiment had two battalions of six troops each. In March 1814 Congress ordered the two dragoon regiments to combine.", "cav-reg-2", 2],
    [1814, 1815, "U.S. Regiment of Light Dragoons", "Light dragoons",
      "The act of 30 March 1814 replaced the 1st and 2nd Light Dragoons with a single regiment of eight troops.", "cav-reg", 4],
    [1812, 1815, "U.S. Regiment of Light Artillery", "Light artillery",
      "The ten companies of light artillery formed a separate regiment throughout the war. The 1814 consolidation applied to the three numbered artillery regiments.", "art-reg", 5],
    [1812, 1814, "1st U.S. Artillery Regiment", "Artillery",
      "The former Regiment of Artillerists had five battalions of four companies each. It joined the Corps of Artillery in 1814.", "art-reg-1", 5],
    [1812, 1814, "2nd U.S. Artillery Regiment", "Artillery",
      "Congress authorized two battalions of ten companies each in January 1812. The regiment joined the Corps of Artillery in 1814.", "art-reg-2", 5],
    [1812, 1814, "3rd U.S. Artillery Regiment", "Artillery",
      "Congress authorized two battalions of ten companies each in January 1812. The regiment joined the Corps of Artillery in 1814.", "art-reg-3", 5],
    [1814, 1815, "U.S. Corps of Artillery", "Artillery",
      "The act of 30 March 1814 combined the three numbered artillery regiments into twelve battalions of four companies each.", "art-corps", 4],
    [1812, 1815, "U.S. Company of Bombardiers, Sappers and Miners", "Engineers",
      "Congress assigned this company to the Corps of Engineers in April 1812. It served on the Niagara frontier in 1814, including the sortie from Fort Erie.", "eng-co", 6]
  );

  return {
    name: "U.S. Regular Army",
    note: "The index lists regular units under the designations they used during each year. The 1814 list includes units before and after consolidation. The 1815 list covers the final weeks of the war, before the Army reduced its strength.",
    sources, units
  };
})();
