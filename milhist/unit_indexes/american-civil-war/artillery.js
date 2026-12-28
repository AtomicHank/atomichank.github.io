// Company rolls reflect the cited dates. A regiment often served at several posts.
window.confederateArtillery = (name, year, context) => {
  const regiment = name.replace(/ Regiment$/i, "");
  const companies = (label, letters, arm = "art") => ({arm, label, letters, count: letters.length});
  const nps = (label, code) => ["National Park Service · " + label,
    "https://www.nps.gov/civilwar/search-battle-units-detail.htm?battleUnitCode=" + code];

  if (regiment === "1st Louisiana Artillery") {
    return {
      groups: [companies("Heavy artillery", "ABCDEGHI")],
      note: "The regiment began with ten companies. Vicksburg National Military Park identifies these eight in the 1863 campaign.",
      sources: [
        ["Vicksburg National Military Park · Louisiana troops", "https://www.nps.gov/vick/learn/historyculture/louisiana-troops-cs.htm"],
        nps("1st Louisiana Heavy Artillery", "CLA0001RAH")
      ]
    };
  }

  if (regiment === "1st North Carolina Artillery") {
    return {
      groups: [companies("Light artillery", "ACDEI"), companies("Heavy artillery", "BFGHK")],
      note: "The 10th North Carolina State Troops served as the 1st Artillery. Its companies served separately. Company H disbanded after Plymouth and K during the winter of 1864–65.",
      sources: [nps("1st North Carolina Artillery", "CNC0001RA")]
    };
  }

  if (regiment === "1st Texas Artillery") {
    return {
      groups: [
        {arm: "art", label: "Galveston", count: 8},
        companies("Sabine Pass", "AF")
      ],
      note: "The return of 30 September 1863 lists eight companies at Galveston without letters and Companies A and F at Sabine Pass. " +
        (year === 1864 ? "This earlier return illustrates the regiment’s organization for the December 1864 entry." :
          "Company F fought at Sabine Pass on 8 September."),
      sources: [
        ["Nafziger · District of Texas, New Mexico and Arizona, 30 September 1863", "https://cgsc.contentdm.oclc.org/digital/api/collection/p15040coll6/id/802/download#page=1"],
        nps("1st Texas Heavy Artillery", "CTX0001RAH")
      ]
    };
  }

  if (regiment !== "1st South Carolina Artillery" && regiment !== "2nd South Carolina Artillery") return null;

  // The field return calls Lamar’s regiment the 1st. The Regulars were a distinct command.
  const lamar = year === 1862 && (name === regiment || /later known as the 2nd/i.test(context));
  const second = lamar || regiment === "2nd South Carolina Artillery";
  const sources = second ? [
    ["Palmetto Riflemen · 2nd South Carolina Artillery", "https://palmettoriflemen.org/SCVDatabase/Artillery/Artillery_Regiment_2nd.html"],
    nps("2nd South Carolina Artillery", "CSC0002RA")
  ] : [
    ["Carolana · 1st South Carolina Artillery (Regulars)", "https://www.carolana.com/SC/Civil_War/1st_sc_artillery.html"],
    nps("1st South Carolina Artillery", "CSC0001RA")
  ];

  if (year === 1865) {
    return {
      groups: [companies("Infantry", "ABCDEFGHIK", "inf")],
      note: "The regiment served as infantry in the Carolinas in 1865. The ten company letters come from its earlier artillery roster. The field return does not give company strengths.",
      sources
    };
  }

  if (lamar) sources.push(["Carolana · Battle of Secessionville", "https://www.carolana.com/SC/Civil_War/1862_06_16_battle_of_secessionville.html"]);
  return {
    groups: second ? [companies("Heavy artillery", "ABCDEFGHIK")] :
      [companies("Light artillery", "A"), companies("Heavy artillery", "BCDEFGHIK")],
    note: lamar ? "The Secessionville return uses the earlier designation for Lamar’s 2nd South Carolina Artillery. These are its ten regimental companies." :
      second ? "The ten companies served at several posts around Charleston. Company A served at Fort Wagner from 1 to 6 September 1863." :
        "The Regulars reached ten companies when K formed on 12 April 1862. Company A served as the regiment’s light battery.",
    sources
  };
};
