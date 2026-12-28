// The return supplies any known quantities. For the other diagrams, keep
// the illustrative field equipment separate from the personnel establishment.
(() => {
  "use strict";
  const army = ["U.S. Army · King of Battle, the 1812 proposal and 1813 regulations",
    "https://history.army.mil/portals/143/Images/Publications/catalog/70-27.pdf#page=63"];
  const coast = ["U.S. Army · The Chesapeake Campaign, 1813–1814, Craney Island",
    "https://history.army.mil/portals/143/Images/Publications/catalog/74-5.pdf#page=15"];

  function equip(model,origin,detail,recorded) {
    const regular = origin === "US";
    const guns = recorded || (regular ? 6 : 4);
    const howitzers = recorded ? (/howitzer/i.test(detail) ? 1 : 0) : regular ? 2 : 0;
    const platoons = guns === 1 ? [1] : [Math.ceil(guns/2), Math.floor(guns/2)];
    const sources = [...model.sources];
    let basis = "";
    if (!recorded) {
      sources.push(regular ? army : coast);
      basis = regular
        ? "The six-piece example follows Wadsworth’s 1812 proposal for four guns and two howitzers. The 1813 regulations called the two groups half divisions."
        : "The four-gun example follows Portsmouth Light Artillery at Craney Island in 1813.";
    }
    const note = [basis, model.total ? "The platoon layout and crew assignments are illustrative." :
      "The platoon layout is illustrative."].filter(Boolean).join(" ");
    return {...model,guns,howitzers,platoons,sources,gunExample:!recorded,gunNote:note};
  }

  window.batteries1812 = {equip};
})();
