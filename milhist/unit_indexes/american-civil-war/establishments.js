// Annual models for the Provisional Army. Strength terms follow the applicable
// act. In particular, "rank and file" includes the noncommissioned officers.
(() => {
  "use strict";
  const statutes = (session, page) => {
    const congress = session.split("-")[0];
    return "https://dheller.org/Timeline-files/US-Statutes/CSA/" + congress +
      "/Public-Laws-" + session + ".pdf#page=" + page;
  };
  const sources = {
    1861: [
      ["6 March 1861 · Volunteer service and regimental staff, sections 7–9", statutes("cp-s1", 19)],
      ["6 March 1861 · Infantry organization, section 6", statutes("cp-s1", 22)],
      ["May 1861 · Appointment of chaplains", statutes("cp-s2", 1)],
      ["16 May 1861 · Quartermaster sergeants, section 6", statutes("cp-s2", 17)],
      ["3 June 1861 · Regimental organization in the instructions to Henry A. Wise, Official Records, series IV, vol. 1, p. 367",
        "https://library.heritagesouth.us/dl?files=or-series4-vol01-sec1.pdf&path=%2Fpdf%2Fofficial-records-armies#page=383"],
      ["21 August 1861 · Fifth company sergeant, section 5", statutes("cp-s3", 22)],
      ["31 August 1861 · Appointment of regimental adjutants", statutes("cp-s3", 43)],
      ["10 December 1861 · Principal musicians in the Provisional Army", statutes("cp-s5", 2)],
      ["William Gilham, Manual of Instruction for the Volunteers and Militia of the Confederate States · Glossary and infantry drill, paragraphs 7–8",
        "https://library.heritagesouth.us/dl?files=gilham-manual-of-instruction-cs-west-johnston-1861.pdf&path=%2Fpdf%2Fconfederate-drill-and-field-manuals#page=35"],
      ["Jackson Purchase Historical Society · Company lettering in the 3rd Kentucky Infantry",
        "https://jacksonpurchasehistoricalsociety.org/wp-content/uploads/2011/04/barry_5.pdf#page=2"]
    ],
    1862: [
      ["16 April 1862 · Infantry company strength, section 12", statutes("c1-s1", 32)],
      ["21 April 1862 · Enlistment of company cooks", statutes("c1-s1", 48)]
    ],
    1863: [
      ["1 May 1863 · Transfer of commissary duties to the quartermaster, sections 1–3", statutes("c1-s3", 42)]
    ],
    1864: [
      ["17 February 1864 · Regimental ensigns", statutes("c1-s4", 64)],
      ["31 May 1864 · Ensign appointments in the Provisional Army", statutes("c2-s1", 4)]
    ],
    1865: [
      ["23 February 1865 · Consolidation of companies, battalions and regiments, act 72, sections 1–7", statutes("c2-s2", 47)]
    ]
  };
  const notes = {
    1861: "The December model shows a volunteer regiment in the Provisional Army. The War Department’s June instructions allowed 64 to 100 privates and four sergeants per company. On 21 August, Congress added a fifth sergeant. A full company under the revised plan had 79 to 115 men.",
    1862: "On 16 April, Congress set the infantry company strength at 125 rank and file. This figure includes the sergeants and corporals. The number present for duty varied by regiment. A second act on 21 April required each captain to enlist four cooks.",
    1863: "On 1 May, Congress abolished the infantry regiment’s separate commissary post. The quartermaster took charge of rations and could draw them from the brigade commissary. The company figures show the authorized strength under the 1862 law.",
    1864: "On 17 February, Congress created the office of ensign to carry the regimental colors. The amendment of 31 May confirmed that the law applied to the Provisional Army. The ten companies below show the authorized organization. Field returns give the strength on a particular date.",
    1865: "The standard regiment still had ten company positions. Under the act of 23 February, commanders could combine companies with fewer than 32 rank and file fit for duty if they could not recruit enough replacements in time. The final section shows the separate rules for companies formed by consolidation."
  };

  function establishment(year) {
    const staff = [
      ["Field officers", "1 colonel, 1 lieutenant colonel and 1 major", "hq"],
      ["Adjutant", "1 lieutenant from a company or a separate appointment", "hq"],
      ["Enlisted staff", "1 sergeant major and 1 quartermaster sergeant", "hq"],
      ["Medical staff", "1 surgeon and 1 assistant surgeon when assigned", "medical"],
      ["Chaplain", "By appointment to the regiment", "hq"],
      ["Principal musician", "1 authorized for the regiment", "inf-unit"]
    ];
    if (year < 1863) {
      staff.push(["Supply officers", "1 assistant quartermaster and 1 assistant commissary when assigned", "support"]);
    } else {
      staff.push(["Quartermaster", "Responsible for equipment, transport and rations", "support"],
        ["Commissary sergeant", "An enlisted man detailed as needed to assist the quartermaster", "support"]);
    }
    if (year === 1864) staff.push(["Ensign", "Carried the colors with the rank of first lieutenant and no field command", "hq"]);
    if (year === 1865) staff.push(["Color bearer", "From 23 February, an enlisted man selected by the commander replaced the ensign", "inf-unit"]);

    const companies = Array.from("ABCDEFGHIK", letter =>
      ["Company " + letter, "Infantry · Captain", "inf-co-" + letter]);
    const company = [
      ["Commissioned officers", "1 captain, 1 first lieutenant and 2 second lieutenants", "hq"],
      ["Noncommissioned officers", "5 sergeants and 4 corporals", "inf-unit"],
      ["Musicians", "2 per company", "inf-unit"],
      year === 1861 ? ["Privates", "64 to 100", "inf-unit"] :
        ["Rank and file", "125 including the 9 noncommissioned officers", "inf-unit"],
      ["Platoons and sections", "2 platoons, each divided into 2 sections for drill", "inf-co"]
    ];
    if (year >= 1862) {
      company.push(["Company cooks", "1 head cook and 3 assistants. The law allowed free or enslaved cooks and required the enslaver’s written consent.", "support"]);
    }
    const groups = [
      { name: "Regimental command and staff", units: staff },
      { name: "10 infantry companies", units: companies },
      { name: "Each standard infantry company", units: company }
    ];
    if (year === 1865) {
      groups.push({
        name: "Companies formed under the consolidation act of 23 February",
        units: [
          ["Rank and file", "64 to 125 men from the same state", "inf-co"],
          ["Commissioned officers", "1 captain, 1 first lieutenant and 1 second lieutenant", "hq"],
          ["Noncommissioned officers", "4 sergeants and 4 corporals within the rank and file", "inf-unit"],
          ["Lieutenant vacancies", "Leave the second lieutenant’s post vacant below 32 fit for duty and the first lieutenant’s post vacant below 16.", "hq"]
        ]
      });
    }
    return {
      title: "Confederate volunteer infantry regiment",
      note: notes[year],
      groups,
      sources: Object.keys(sources).filter(y => y <= year).reverse().flatMap(y => sources[y])
    };
  }
  window.csaEstablishments = Object.fromEntries([1861, 1862, 1863, 1864, 1865].map(year => [year, establishment(year)]));
})();
