// A legion could split across several commands. The battle path selects the
// component in that command. A dated company count in the OOB takes precedence.
(() => {
  const nps = (label, code) => ["National Park Service · " + label,
    "https://www.nps.gov/civilwar/search-battle-units-detail.htm?battleUnitCode=" + code];
  const record = (groups, note, ...sources) => ({groups, note, sources});
  const inf = (count, label = "Infantry") => ({arm: "inf", count, label});
  const cav = (count, label = "Cavalry") => ({arm: "cav", count, label});
  const battery = (label = "Artillery") => ({arm: "art", count: 1, label});

  window.civilWarLegion = (name, year, context = "") => {
    const mounted = /cavalry|forrest/i.test(context);
    const parts = (foot, horse, ...other) => context ? [mounted ? horse : foot] : [foot, horse, ...other];

    if (name === "Georgia Legion (22/226)" && /Cobb/.test(context)) {
      return record([inf(6)],
        "The Crampton’s Gap marker identifies these 248 men as Cobb’s Legion infantry. The six positions illustrate the original battalion described on the marker. The return records personnel only.",
        ["Crampton’s Gap · Cobb’s Brigade and Cobb’s Georgia Legion", "https://stonesentinels.com/less-known/south-mountain/cobbs-brigade-marker/"]);
    }
    if (/hilli?ard/i.test(name)) {
      const units = [inf(7, "1st Battalion"), inf(6, "2nd Battalion"),
        inf(6, "3rd Battalion"), inf(4, "4th Battalion · Artillery serving as infantry")];
      const battalion = /^([1-4])(?:st|nd|rd|th) Alabama Battalion/i.exec(name);
      return record(battalion ? [units[Number(battalion[1]) - 1]] : units,
        "Shaver gives these company counts for the four foot battalions. The cavalry had detached before Chickamauga. The legion dissolved in November 1863.",
        ["Lewellyn Shaver · A History of the Sixtieth Alabama Regiment (1867), chapter I", "https://library.heritagesouth.us/dl?files=shaver-lewellyn-a-history-sixtieth-alabama-regiment-1867.pdf&path=%2Fpdf%2Fregimental-histories%2Falabama#page=11"],
        ["Ohio State University · Hilliard’s Legion", "https://ehistory.osu.edu/exhibitions/Regimental/alabama/confederate/hilliard"]);
    }
    if (/cherokee/i.test(name)) {
      return record([{...inf(10), letters: "ABCDEFGHIK"}, {...cav(5), letters: "ABCDE"}],
        "The Georgia State Guards roster lists infantry and cavalry under separate sets of company letters.",
        ["Research OnLine · Cherokee Legion, Georgia State Guards", "https://www.researchonline.net/gacw/unit128.htm"]);
    }
    if (/cobb/i.test(name)) {
      const horse = year < 1863 ? cav(6, "Original cavalry") : cav(year > 1864 ? 10 : 11);
      return record(parts(inf(7), horse, battery("Troup Light Artillery")),
        "The infantry, cavalry and Troup Light Artillery served separately. The cavalry grew from six companies to eleven, then transferred one in July 1864. The 1864 model precedes that transfer.",
        nps("Cobb’s Legion", "CGACOBBL"));
    }
    if (/phillip/i.test(name)) {
      return record(parts(inf(year < 1863 ? 15 : 9), cav(6, "Cavalry before June 1864")),
        "The two battalions served separately. The Park Service records 15 original infantry companies, consolidated to nine by mid-1863. The cavalry model predates the transfers of June and July 1864.",
        nps("Phillips’ Legion", "CGAPHILL"));
    }
    if (/jeff(?:erson)?\.? davis/i.test(name)) {
      return record([cav(3, "Mississippi cavalry"), cav(2, "Alabama cavalry"), cav(1, "Georgia cavalry")],
        "The January 1862 organization shows the six founding companies. Later assignments changed the composition, particularly in July 1864.",
        nps("Jeff Davis Legion", "CMSJEFFLC"));
    }
    if (/hampton/i.test(name)) {
      const letters = year < 1862 ? "ABCDEF" : year < 1863 ? "ABCDEFGH" : "ABCDEFGHIK";
      const foot = {...inf(letters.length), letters};
      return record(context || year > 1861 ? [foot] : [foot, cav(3), battery()],
        year < 1862
          ? "The June 20, 1861 roll lists six infantry companies, three cavalry companies and one artillery company. The fourth cavalry position was vacant. Only the infantry fought at First Manassas."
          : "Companies G and H joined the infantry in August 1861. Companies I and K arrived in November 1862, after the Maryland campaign. The cavalry and artillery served separately.",
        ["The Civil War in the East · Hampton’s Legion Infantry", "https://civilwarintheeast.com/confederate-regiments/south-carolina/hampton-legion-sc-infantry/"],
        ["Yorkville Enquirer · June 20, 1861, p. 1", "https://historicnewspapers.sc.edu/lccn/sn84026925/1861-06-20/ed-1/seq-1/"],
        nps("Hampton Legion", "CSCHAMPL"));
    }
    if (/holcombe/i.test(name)) {
      const foot = inf(year < 1864 ? 8 : 10);
      return record(year >= 1864 && !mounted ? [foot] : parts(foot, cav(4)),
        "The infantry began with eight companies and later expanded to ten. The four cavalry companies served separately and joined the 7th South Carolina Cavalry.",
        nps("Holcombe Legion", "CSCHOLCL"));
    }
    if (/waul/i.test(name)) {
      const foot = [inf(6, "1st Infantry Battalion"), inf(6, "2nd Infantry Battalion")];
      return record(context ? foot : [...foot, cav(6), battery("Six-gun battery")],
        "Waul raised twelve infantry companies, six cavalry companies and a battery in 1862. The cavalry and artillery detached. The two infantry battalions served at Vicksburg.",
        ["Texas State Historical Association · Waul’s Texas Legion", "https://www.tshaonline.org/handbook/entries/wauls-texas-legion"]);
    }
    if (/miles/i.test(name)) {
      return record(parts(inf(7), cav(5)),
        "The seven-company infantry battalion surrendered at Port Hudson in July 1863. The five cavalry companies served separately.",
        nps("Miles’ Legion", "CLAMILEL0V"));
    }
    if (/thomas/i.test(name)) {
      return record([inf(10, "Infantry regiment")],
        "The ten companies represent the infantry regiment in Thomas’s Legion. Other troops attached to the legion are outside this model.",
        ["North Carolina Department of Natural and Cultural Resources · Thomas’s Legion", "https://www.dncr.nc.gov/blog/2024/01/23/thomass-legion-q-56"]);
    }
    if (/rucker/i.test(name)) {
      return record([cav(7, "12th Tennessee Cavalry Battalion"), cav(6, "16th Tennessee Cavalry Battalion")],
        "The battalions served together from June 1863 to March 1864. Counts reflect their expanded organizations. The number of companies present at Chickamauga is uncertain.",
        nps("12th Tennessee Cavalry Battalion", "CTN0012BC"), nps("16th Tennessee Cavalry Battalion", "CTN0016BC"));
    }
    if (/1st Texas Legion|whitfield/i.test(name)) {
      return record([cav(5, "Dismounted cavalry")],
        "Whitfield’s original command combined four Texas companies and one Arkansas company. It fought dismounted at Corinth and later expanded as the 27th Texas Cavalry.",
        ["Texas State Historical Association · Whitfield’s Legion", "https://www.tshaonline.org/handbook/entries/whitfields-legion"]);
    }
    return record([], "The available order of battle does not establish a company breakdown for this legion.");
  };
})();
