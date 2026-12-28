// The annual index, field returns and regiment pages use the same designations.
(() => {
  "use strict";
  const roster = window.usOrders.stateRoster;
  const isMounted = row => row[5].startsWith("cav-") || row[5].startsWith("mixed-");

  // Match named detachments to the parent organization, retaining the return's
  // own title, strength and origin on the field card and at the top of the MTOE.
  function lookup(year, [entry, detail, marker]) {
    const [origin,arm,,n] = marker.split("-");
    let code = origin, name, key;
    if (arm === "cav" && origin === "US" && n) {
      // Two returns print Moylan against the 3rd. The number and name disagree.
      if (n === "3" && /Moylan/i.test(detail)) return;
      key = "cav-reg-" + n;
    } else if (entry === "Connecticut Light Horse" && /Sheldon/.test(detail)) key = "cav-reg-5";
    else if (/^Morris’ Troop of Philadelphia|^Det\. First City Troop$/.test(entry)) name = "Philadelphia Light Horse";
    else if (entry === "Captain Allen McLane’s Delaware Horse") name = "McLane’s Delaware Company";
    else if (entry === "New Hanover Light Horse") name = entry;
    else if (entry === "3rd County North Carolina Horse" && /Jones/.test(detail)) name = "North Carolina Light Dragoons";
    else if (entry === "Det/North Carolina Dragoons" && /Gamble/.test(detail)) name = "North Carolina State Light Dragoons";
    else if (origin === "SC" && /South Carolina Dragoons/.test(entry) && /Horry|Maham/.test(detail)) name = "South Carolina Light Dragoons";
    else if (entry === "South Carolina Militia" && /Snipes/.test(detail)) name = "Snipes’s Troop of Horse";
    else if (entry === "Militia" && arm === "cav" && /Elliot/.test(detail)) {
      code = "SC";
      name = "Elliott’s Mounted Independent Company";
    } else if (entry === "McCall’s Mounted Militia") {
      code = "SC";
      name = entry;
    } else if (entry === "Det. Moylan’s Light Dragoons") key = "cav-reg-4";
    else if (entry === "Det. Bland’s Light Dragoons") key = "cav-reg-1";
    else if (entry === "Sheldon’s Light Dragoons") key = "cav-reg-2";
    else if (year === 1781 && arm === "cav" && (/^Washington’s /.test(entry) || /W\. Washington/.test(detail))) {
      code = "US";
      key = "cav-reg-3";
    } else if (year === 1781 && entry === "White’s Cavalry Regiment") {
      code = "US";
      key = "cav-reg-1";
    } else if ((/^Partizan (Corps|Rangers)$/.test(entry) && /Lee/.test(detail)) ||
               (year === 1781 && /^Legion (Infantry|Cavalry)$/.test(entry))) name = "Lee’s Legion";
    else if (/^Mar(e)?chaussie$/i.test(entry) && /Heer/i.test(detail)) name = "Marechaussee Corps";
    else if (entry === "Independent Corps" && /Bedkin/.test(detail)) name = "Bedkin’s Independent Troop of Light Horse";
    else if (arm === "mixed" || arm === "cav") name = entry;
    else return;
    const match = roster.states[code]?.units.find(row =>
      (key ? row[5] === key : row[2] === name) && row[0] <= year && year <= row[1] && isMounted(row));
    if (match) return {code, title:match[2]};
  }
  window.revolutionCavalry = {isMounted, lookup};
})();
