// Mounted volunteer commands whose company lists differ from the generic militia plan.
(() => {
  "use strict";
  const tennessee = ["Tennessee State Library and Archives, Tom Kanon · Regimental Histories of Tennessee Units During the War of 1812",
    "https://s3.amazonaws.com/sharetngov.tnsosfiles.com/tsla/history/military/1812reg.htm"];
  const returns = ["Library of Congress · New Orleans returns, 28 December 1814 and 6 January 1815, in Bassett’s Correspondence of Andrew Jackson",
    "https://tile.loc.gov/storage-services/service/mss/maj/01032/01032_0187_0194.pdf#page=9"];
  const morning = ["Thomas Hinds · Squadron morning report, 29 January 1815, reproduced in Read ’Em Again, catalog 25-5, item 3",
    "https://read-em-again.cdn.bibliopolis.com/images/upload/catalog-25-5-for-upload.pdf#page=6"];

  // The Tennessee histories list company commanders by enlistment period.
  // Keep the two Dyer commands and the two lists for the combined 2nd distinct.
  const tours = {
    Chiles:[1814,1815,"cav-bn","Conway Cumming Price Stephens Tipton"],
    Russell:[1814,1815,"cav-bn","Chism Cowan Hodges Mitchie Russell Trimble Williams"],
    Bunch:[1813,1814,"cav-reg-1","Cumming Houston Inman Jobe Mann Penny Stephens Vance"],
    Perkins:[1813,1814,"cav-reg-1","Doak Elliott Johnson Marr McMahan Patterson Pipkin Quarles"],
    Higgins:[1813,1814,"cav-reg-2","Allen Cheatham Crane Dale Doak Eldridge Griffith Hamilton Hill Kirkpatrick"],
    Williamson:[1814,1815,"cav-reg-2","Burdett Cook Crane Doak Dobbins Hutchings Martin Metcalf Moore Nealy Pace Porter Scurry Steele Tate Williams"],
    Williams:[1812,1813,"cav-reg","Bunch Vance Walker"],
    Brown:[1814,1814,"cav-reg","Chiles Lewin McKamy Rainey Standifer Trimble White"],
    Coffee:[1812,1813,"cav-reg","Baskerville Bradley Byrn Coleman Jetton Kavanaugh McKeen Molton Smith Stump Terrill"],
    Dyer:[1814,1815,"cav-reg-1","Allen Dickson Edmonston Evans Hudson Jones McMahon Owen White Williams Wyatt"],
    "Dyer (Creek War)":[1813,1814,"cav-reg","Berry Crawford Farmer Haggard Kavanaugh McKenney Miller Mitchell Molton Moore D.Smith G.Smith Terrill"]
  };
  function group(label, list, start = 1) {
    const captains = list.split(" ");
    const letters = captains.map((_,i) => String(start + i));
    return {label,count:captains.length,letters,captains};
  }
  function organization(code, key, name, y) {
    if (code === "MS" && key === "cav-bn" && /Hinds|Mississippi cavalry/i.test(name)) {
      if (y === 1814) return {
        example:true,
        groups:[{label:"Example troop only",count:1,letters:["1"]}],
        note:"The 28 December return lists 351 mounted dragoons without a company breakdown. This single troop illustrates the organization. The number of troops in December is unknown.",
        sources:[returns]
      };
      if (y === 1815) return {
        groups:[group("Hinds’s squadron · 6 January","Kemp Doherty Richardson Gerald Smith Dearmond Adams")],
        note:"Major Thomas Hinds reported 351 men in seven companies on 6 January. His 29 January morning report lists five troops. The cards follow the earlier return, and individual field returns show the men present on other dates.",
        sources:[returns,morning]
      };
    }
    if (code !== "TN") return null;
    const commander = /\(([^)]+)\)$/.exec(name)?.[1];
    if (commander === "Alcorn and Cannon" && key === "cav-reg-2" && y === 1813) {
      const alcorn = group("Alcorn’s command","Baskerville Boyd Bradley Byrne Jetton Locke McKeen Stump Ross Winston");
      const cannon = group("Cannon’s command","Allen Brandon Cantrell Demsey Edwards Hanby Harpole Hogan Jones Martin Patterson Walton Williams Yardley",alcorn.count + 1);
      return {groups:[alcorn,cannon],sources:[tennessee],
        note:"The Tennessee archives list ten captains under John Alcorn and fourteen under Newton Cannon. The two lists follow the commands that formed the 2nd Regiment. They do not establish that all 24 companies served together."};
    }
    const earlyDyer = commander === "Dyer" && key === "cav-reg";
    const tour = tours[earlyDyer ? "Dyer (Creek War)" : commander];
    if (!tour || key !== tour[2] || y < tour[0] || y > tour[1]) return null;
    const unit = group(commander + (key === "cav-bn" ? "’s battalion" : "’s regiment"), tour[3]);
    let note = "The Tennessee archives list " + unit.count + " company commanders for this tour. The cards follow that roster. The number of companies present varied by date.";
    if (earlyDyer) {
      // The list includes Lt. James Berry and two Smiths, so do not prefix every name with Capt.
      delete unit.captains;
      note += " The list includes Lieutenant James Berry and Captains David and George Smith.";
    }
    return {groups:[unit],note,sources:[tennessee]};
  }
  window.mounted1812 = {organization};
})();
