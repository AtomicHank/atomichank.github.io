// The federal line and the volunteers raised directly by the United States.
// The state register already includes the companies of the Territorial regiment.
window.army1898 = (() => {
  "use strict";
  const plans = new WeakMap();
  const parents = new WeakMap();
  const alphabet = "ABCDEFGHIKLM";
  const ordinal = n => n + (n >= 11 && n <= 13 ? "th" : (["th", "st", "nd", "rd"][n % 10] || "th"));
  const group = (arm, label, letters) => ({arm, label, letters:[...letters], count:letters.length});

  // The annual view groups the authorized slots in letter order. Campaign
  // returns have their own troop lists and can combine different letters.
  function regiment(arm) {
    const level = arm === "cav" ? "Squadron" : "Battalion";
    return [0, 4, 8].map(i => group(arm, ordinal(i / 4 + 1) + " " + level, alphabet.slice(i, i + 4)));
  }

  function register(roster) {
    const army = roster.states.US ||= {name:"U.S. Army", units:[]};
    function source(label, url) {
      const previous = roster.sources.findIndex(ref => ref[1] === url);
      return previous >= 0 ? previous : roster.sources.push([label, url]) - 1;
    }
    const regular = "Regular Army";
    const volunteers = "Volunteers";
    function add(title, service, detail, key, ref, groups, parent) {
      let row = army.units.find(unit => unit[2] === title);
      if (!row) {
        row = [1898, 1898, title, service, detail, key, ref];
        army.units.push(row);
      }
      if (groups) plans.set(row, groups);
      if (parent) parents.set(row, parent);
      return row;
    }

    const infantry = source("Act of 26 April 1898, §§ 1–3 · Wartime infantry organization",
      "https://www.govinfo.gov/content/pkg/STATUTE-30/pdf/STATUTE-30-Pg364-2.pdf");
    const cavalry = source("U.S. Army Lineage Series · Armor-Cavalry, Part I",
      "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH/www.army.mil/cmh-pg/books/lineage/arcav/arcav.htm");
    const artillery = source("Act of 8 March 1898, § 2 · Regiments of artillery",
      "https://www.govinfo.gov/content/pkg/STATUTE-30/pdf/STATUTE-30-Pg261.pdf");
    const campaigns = source("Jess Giessel and Patrick McSherry · U.S. Army order of battle in 1898",
      "https://spanamwar.com/usoob.htm");
    const riley = source("History of Fort Riley · Light artillery in the war with Spain",
      "https://alfredgibbs.com/?page_id=13518");
    const sixth = source("E. D. Scott · Gunner in Luzon, The Field Artillery Journal, November–December 1939",
      "https://tradocfcoeccafcoepfwprod.blob.core.usgovcloudapi.net/fires-bulletin-archive/1939/NOV_DEC_1939/NOV_DEC_1939_FULL_EDITION.pdf#page=51");
    const engineers = source("National Archives · Records of Regular Army mobile units, engineer battalions",
      "https://www.archives.gov/research/guide-fed-records/groups/391.html");
    const correspondence = "https://history.army.mil/portals/143/Images/Publications/catalog/70-28-p1.pdf#page=";
    const fifth = source("War Department · Light Battery D, 5th Artillery at Hormigueros", correspondence + "400");
    const seventh = source("War Department · Light Batteries C and M, 7th Artillery, 28 July", correspondence + "339");
    const astor = source("War Department · Correspondence Relating to the War with Spain, vol. 1, Astor Battery",
      correspondence + "638");
    const immunes = source("U.S. Army Lineage Series · Infantry, Part I, the war with Spain",
      "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/I%20Pdf/cmhPub_60-3-1.pdf#page=51");
    const riders = source("Library of Congress · The Rough Riders",
      "https://guides.loc.gov/world-of-1898/rough-riders");
    const volunteerEngineers = source("Engineering News, 22 June 1899 · The volunteer engineers",
      "https://upload.wikimedia.org/wikipedia/commons/2/25/Engineering_News-Record_and_American_Railway_Journal_1899-06-22-_Vol_41_Iss_25_%28IA_sim_enr_1899-06-22_41_25%29.pdf#page=17");

    for (let n = 1; n <= 25; n++) {
      add(ordinal(n) + " U.S. Infantry", regular,
        "The April wartime establishment authorized three battalions of four companies. Field battalions could have different company assignments.",
        "inf-reg-" + n, infantry, regiment("inf"));
    }
    for (let n = 1; n <= 10; n++) {
      add(ordinal(n) + " U.S. Cavalry", regular,
        "Three squadrons of four troops at full strength. Field squadrons could draw troops from across the regiment.",
        "cav-reg-" + n, cavalry, regiment("cav"));
    }
    // Lettered light batteries have their own records for direct battle links.
    // Heavy batteries remain in the regiment's twelve-battery establishment.
    const batteries = [
      {E:campaigns, K:campaigns}, {A:campaigns, F:campaigns}, {C:campaigns, F:campaigns},
      {B:riley, F:riley}, {D:fifth, F:riley}, {D:sixth, G:sixth}, {C:seventh, M:seventh}
    ];
    batteries.forEach((references, i) => {
      const n = i + 1;
      const name = ordinal(n) + " U.S. Artillery";
      const light = Object.keys(references);
      const heavy = [...alphabet].filter(letter => !light.includes(letter));
      const parent = add(name, regular,
        "The March establishment provided twelve batteries. Batteries " + light[0] + " and " + light[1] + " served as light artillery.",
        "art-reg-" + n, artillery, [
          {...group("art", "Light batteries", light), light:true},
          {...group("art", "Heavy batteries", heavy), heavy:true}
        ]);
      for (const [letter, ref] of Object.entries(references)) {
        add("Battery " + letter + ", " + name, regular, "Light battery of the " + name + ".",
          "art-co-" + letter + "-" + n, ref, null, parent);
      }
    });
    add("U.S. Battalion of Engineers", regular, "Five engineer companies in the regular battalion.",
      "eng-bn", engineers, [group("eng", "Engineer companies", "ABCDE")]);
    add("Astor Battery", regular,
      "An independent light battery mustered in New York City on 1 June with three officers and 98 enlisted men. Served in the Philippines.",
      "art-co", astor);

    for (let n = 1; n <= 10; n++) {
      add(ordinal(n) + " U.S. Volunteer Infantry", volunteers,
        "One of ten federal regiments known as the Immunes. Recruiters sought men they believed had immunity to tropical diseases.",
        "inf-reg-" + n, immunes, regiment("inf"));
    }
    for (let n = 1; n <= 3; n++) {
      add(ordinal(n) + " U.S. Volunteer Cavalry", volunteers,
        n === 1 ? "Rough Riders · Leonard Wood and Theodore Roosevelt organized the regiment. Eight of its twelve troops went to Cuba."
          : "Federal volunteer cavalry raised separately from the state quotas. Three squadrons of four troops.",
        "cav-reg-" + n, n === 1 ? riders : cavalry, regiment("cav"));
      add(ordinal(n) + " U.S. Volunteer Engineers", volunteers,
        "One of three federal volunteer engineer regiments authorized in May. Each had twelve companies.",
        "eng-reg-" + n, volunteerEngineers, regiment("eng"));
    }
  }
  return {register, groups:row => plans.get(row) || null, parent:row => parents.get(row) || null};
})();
