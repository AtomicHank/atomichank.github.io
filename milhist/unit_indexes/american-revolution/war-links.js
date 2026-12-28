// Join a field entry to a single annual designation. The original Nafziger
// wording and the group/row indexes stay with the link, including repeats.
(() => {
  const cache = new Map();
  function candidates(code, year) {
    const key = code + year;
    if (!cache.has(key)) {
      const units = window.usOrders.stateRoster.states[code]?.units || [];
      cache.set(key, units.filter(([a,b]) => a <= year && b >= year));
    }
    return cache.get(key);
  }
  function lookup(year, [entry, detail, marker], date = "") {
    if (marker.includes("-art-") || detail === "2 artillery cos")
      return window.artilleryLookup(year, [entry, detail, marker], date);
    const mounted = window.revolutionCavalry.lookup(year, [entry, detail, marker]);
    if (mounted) return mounted;
    if (marker.includes("-cav-")) return;
    const code = marker.split("-")[0];
    const units = candidates(code, year);
    if (!units.length || year < 1776) return;
    const state = window.usOrders.stateRoster.states[code].name;
    let title = entry;
    if (year === 1776) {
      // Earlier returns use the old New York numbers until the April reorganization.
      if (code === "NY" && /^(January|February|March|April) /.test(date) && /^[234](nd|rd|th) New York Regiment$/.test(entry)) return;
      if (["MA","NH","CT","RI"].includes(code)) {
        const numeric = entry.match(/^(\d+(?:st|nd|rd|th)) (.+) Regiment$/);
        if (numeric && [state, state + " Continental"].includes(numeric[2]))
          title = numeric[1] + " Continental Regiment";
        if (entry === "11th Continental Battalion" && code === "RI") title = "11th Continental Regiment";
        if (entry.startsWith("Burral’s Connecticut ")) title = "Burrall’s Regiment";
        if (entry === "Ward’s Connecticut Regiment" || entry === "Ward Regiment") title = "Ward’s Regiment";
        if (entry === "Bedel’s New Hampshire Regiment") title = "Bedel’s Regiment";
      }
      if (code === "NY" && entry === "New York Militia") {
        const commander = detail.split(" · ")[0].split(" ").at(-1);
        title = units.find(r => r[2].startsWith(commander + "’") && r[3] === "Militia")?.[2];
      }
      if (["NJ","PA"].includes(code) && entry.startsWith(state + " ") && entry.includes("Militia") && detail)
        title = entry.slice(state.length + 1) + " · " + detail;
      if (code === "DE" && ["Delaware Battalion", "Haslet Regiment"].includes(entry)) title = "Delaware Regiment";
      if (code === "MD" && entry === "Maryland Regiment" && /Smallwood/.test(detail)) title = "Maryland Battalion";
      if (code === "PA" && ["Hand Regiment", "1st Pennsylvania Continental Regiment"].includes(entry))
        title = "1st Continental Regiment";
      if (code === "PA" && /^(1st|2nd) Battalion, Miles/.test(entry)) title = "Pennsylvania State Rifle Regiment";
    }
    if (code === "MA" && (year === 1777 || year === 1778)) {
      const number = entry.match(/^(\d+(?:st|nd|rd|th)) Massachusetts(?: Regiment(?: Whiting)?)?$/);
      if (number) title = units.find(u => u[3] === "Continental Army" &&
        u[4].includes("the " + number[1] + " Massachusetts"))?.[2];
    }
    if (code === "VA" && /^(1st|2nd) Virginia State$/.test(entry)) title += " Regiment";
    if (code === "NC" && entry === "10th North Carolina Regiment") title = "Sheppard’s Regiment";
    if (code === "SC") {
      title = title.replace("Bn, Charleston", "Battalion Charleston");
      if (/^[3-6](rd|th) South Carolina (Rangers|Regiment Rangers|Rifles|Artillery|Regiment of Continental Artillery)/.test(title))
        title = entry.split(" ")[0] + " South Carolina Regiment";
    }
    if (code === "RI" && entry === "Olney’s Rhode Island Regiment") title = "Rhode Island Regiment";
    if (code === "GA" && /^\d[a-z]+ Georgia Battalion$/.test(entry)) title = entry.replace("Battalion", "Regiment");
    if (code === "MD" && entry === "1st Maryland of the Continental Line") title = "1st Maryland Regiment";
    if (/^\d+[a-z]+ Regiment of .+ Continentals$/.test(entry))
      title = entry.split(" ")[0] + " " + state + " Regiment";
    if (/^\d+[a-z]+ /.test(entry) && entry.endsWith(" " + state) && title === entry) title += " Regiment";
    if ((code === "NY" || code === "VA") && entry.endsWith(" Continental Regiment"))
      title = entry.replace(" Continental", "");
    if (units.some(u => u[2] === title)) return {code, title};
  }
  function returns(code, year, title) {
    const found = [];
    for (const record of window.revolutionOrders.rosters) {
      if (!record.date.endsWith(String(year))) continue;
      record.groups.forEach((group, groupIndex) => group.units.forEach((row, rowIndex) => {
        const target = lookup(year, row, record.date);
        if (target?.code === code && target.title === title)
          found.push({record, group, row, groupIndex, rowIndex});
      }));
    }
    return found;
  }
  window.warLinks = { lookup, returns };
})();
