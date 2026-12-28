// Match the organization behind a field entry without changing the wording
// on the return. Several of the state batteries carry US markers in the field.
(() => {
  "use strict";

  function annual(year, code, target) {
    const units = window.usOrders.stateRoster.states[code]?.units || [];
    const matches = units.filter(([from,to,title,,,marker]) =>
      from <= year && year <= to && marker.startsWith("art-") &&
      (title === target || marker === target));
    if (matches.length === 1) return {code, title:matches[0][2]};
  }

  // The Trenton and Princeton lists use the same seven captions. Bauman
  // and Sargent were on the rolls of the new regiments from 1 January 1777.
  const batteries = {
    "Niel Battery":["NJ","New Jersey Artillery"],
    "Hugg Battery":["NJ","New Jersey Artillery"],
    "Moulder Battery":["PA","Philadelphia Artillery"],
    "Forrest Battery":["PA","Pennsylvania State Artillery"],
    "Hamilton Battery":["NY","New York Artillery Company"],
    "Baumann Battery":["US","Bauman’s Continental Artillery Company","art-reg-2"],
    "W. Sargeant Battery":["US","art-reg","art-reg-3"]
  };

  function lookup(year, [entry, detail = "", marker], date = "") {
    const [code, arm, size, number] = marker.split("-");
    // Cadwalader's two artillery companies share the Philadelphia militia's
    // infantry marker in the December return.
    if (marker === "PA-inf-unit" && year === 1776 && date === "December 1776" &&
        entry === "Pennsylvania Philadelphia Militia" && detail === "2 artillery cos")
      return annual(year, "PA", "Philadelphia Artillery");
    if (arm !== "art") return;
    const us = target => annual(year, "US", target);
    if (code === "SC") {
      if (/^(?:Det\. |1st, 2nd, 3rd Cos, )?4th South Carolina(?: Artillery| Regiment(?: of Continental Artillery)?)?$/.test(entry) ||
          (year === 1780 && entry === "South Carolina Artillery"))
        return annual(year, code, "4th South Carolina Regiment");
      if (entry === "Charleston Battalion") return annual(year, code, "Charleston Battalion of Artillery");
    }
    if (code === "RI") {
      if (year === 1775 && /^Rhode Island Artillery(?: Company)?$/.test(entry)) {
        // The train passed to Continental service on 14 June. The army
        // returns from July through December are all after that transfer.
        if (/^(?:(?:\d+ )?(?:July|August|September|October|November|December)|(?:1[4-9]|2\d|30) June) /.test(date))
          return us("Rhode Island Train of Artillery");
        if (/^(?:[1-9]|1[0-3]) June /.test(date)) return annual(year, code, "Rhode Island Artillery Company");
        return;
      }
      if (entry === "Rhode Island State" && /^Elliott?\b/.test(detail))
        return annual(year, code, "Rhode Island State Artillery");
    }
    if (code === "PA") {
      if (entry === "Proctor’s Pennsylvania Artillery") return annual(year, code, "Pennsylvania State Artillery");
      // The July return retains Jones's name after Freeman took over on 16 April.
      if (year === 1780 && entry === "Pennsylvania Independent Company" && /^Jones\b/.test(detail))
        return us("Freeman’s Continental Artillery Company");
    }
    if (code === "VA" && year === 1776 && entry === "2 Unknown Virginia Batteries" && date === "December 1776")
      return annual(year, code, "Virginia Artillery Batteries");
    if (code === "NC" && year === 1780 && entry === "North Carolina Artillery")
      return us("North Carolina Continental Artillery Company");
    if (code === "CTNY" && year === 1781 && entry === "2nd New York & Connecticut Regiment" && /\bLamb\b/.test(detail))
      return us("art-reg-2");
    if (code !== "US") return annual(year, code, entry);

    if ((year === 1776 || year === 1777) && Object.hasOwn(batteries, entry)) {
      const [origin, original, successor] = batteries[entry];
      return annual(year, origin, year === 1777 && successor ? successor : original);
    }
    if (year < 1777) {
      if (entry === "United Colonies Artillery" ||
          (year === 1775 && /^(Gridley|Trevett|Callender) Artillery Company$/.test(entry)))
        return us("art-reg");
      if (year === 1776) {
        if (entry === "Lamb’s Artillery") return us("Wool’s Artillery Detachment");
        if (entry === "Continental Artillery" || entry === "8 Companies, Contnental Artillery" ||
            (entry === "Continental Artillery Company" && /\bBadlam\b/.test(detail)) ||
            (date === "December 1776" && entry === "9 Companies" && detail === "497 men"))
          return us("art-reg");
      }
    }
    if (year === 1778 && /^Stevens\b/.test(detail) && /^(3 Companies|3rd Continental Companies)$/.test(entry))
      return us("Stevens’ Provisional Artillery Battalion");
    if (year === 1781 && entry === "Lamb’s 2nd Regiment") return us("art-reg-2");

    // Do not assign a joint return (including Crane & Harrison) to either
    // parent. A battery's number need not be the parent regiment's number.
    if (entry.includes("&") || /\bCrane & Harrison\b/.test(detail)) return;
    const match = entry.match(/^(?:\d+ (?:Cos|Company|Companies), |Det\/|.+ Battery )?(1st|2nd|3rd|4th) (?:Continental(?: Artillery)?|Regiment)$/);
    if (match) {
      const n = match[1][0];
      if (size !== "co" && number && number !== n) return;
      const commander = detail.split(" · ")[0];
      const regiment = {Harrison:"1", Lamb:"2", Crane:"3", Proctor:"4", Procter:"4"};
      if (Object.hasOwn(regiment, commander) && regiment[commander] !== n) return;
      return us("art-reg-" + n);
    }
    return annual(year, code, entry);
  }
  window.artilleryLookup = lookup;
})();
