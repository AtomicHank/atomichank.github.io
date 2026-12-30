"use strict";
(function (cw) {
  // Reuse the 1990 records for home charts. Campaign groupings live on this page.
  const units = new Map(cw.rows.filter(r=>r.from <= 1990 && r.to >= 1990).map(r=>[cw.slug(r), r]));
  const groundCampaign = {
    "82id": "Advanced toward As Salman behind the French 6th Light Armored Division",
    "101id": "Launched air assaults from Forward Operating Base Cobra",
    "24id": "Moved to cut Iraqi withdrawal routes in the Euphrates valley",
    "197th-infantry-brigade": "Attached to the 24th Infantry Division",
    "3rd-armored-cavalry-regiment": "Protected the flank of XVIII Airborne Corps",
    "1id": "Breached the Iraqi defenses for VII Corps",
    "3rd-brigade-2nd-armored-division": "2nd Armored Division (Forward) · Attached to the 1st Infantry Division",
    "1ad": "Attacked Republican Guard units northeast of Al Busayyah",
    "3ad": "Fought the Tawakalna Division east of Al Busayyah",
    "2nd-armored-cavalry-regiment": "Fought at 73 Easting on 26 February",
    "1cd": "Theater reserve until its release to VII Corps on 26 February",
    tiger: "Tiger Brigade · Attached to the 2nd Marine Division"
  };
  for (const card of document.querySelectorAll("[data-corps]")) {
    const id = card.dataset.corps;
    card.insertAdjacentHTML("afterbegin",cw.marker({id},1990,"corps","headquarters",id));
  }
  for (const group of document.querySelectorAll("[data-units]")) {
    const storm = group.closest("section").id === "desert-storm";
    group.innerHTML = group.dataset.units.split(" ").map(key=>{
      const slug = key === "tiger" ? "ra-2ad" : key.startsWith("ng-") ? key : "ra-" + key;
      const r = units.get(slug);
      const name = key === "tiger" ? "1st Brigade, 2nd Armored Division" : r.name;
      const detail = storm ? groundCampaign[key] : r.station;
      const label = key === "tiger" ? "Division home chart" : "Home-station chart";
      return `<a class="us-card" href="cold-war.html?year=1990&amp;unit=${slug}">
        ${cw.symbol(r,1990,name,cw.base(r))}
        <span class="us-copy"><strong>${name}</strong><span>${detail}</span><small>${label}</small></span>
      </a>`;
    }).join("");
  }
})(window.coldWar);
