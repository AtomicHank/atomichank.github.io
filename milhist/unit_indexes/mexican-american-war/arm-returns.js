// Keep the names and arms shown in each field order. A company can change
// commanders, and a mounted company can serve the guns or fight on foot.
window.armReturns1846 = (() => {
  "use strict";
  const parents = new WeakMap();
  const artillery = n => ["U.S. Army · " + ["","First","Second","Third","Fourth"][n] + " Regiment of Artillery, Mexican War",
    "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/r%26h/r%26h-" + n + "art.htm"];
  const batteries = ["Lester R. Dillon · American Artillery in the Mexican War, Scott’s field batteries",
    "https://digital.library.unt.edu/ark:/67531/metadc131088/m1/77/"];
  const veracruz = ["Lester R. Dillon · American Artillery in the Mexican War, Veracruz battery commands",
    "https://digital.library.unt.edu/ark:/67531/metadc131088/m1/68/"];
  const west = ["U.S. Army Command and General Staff College · Army of the West, appendix A",
    "https://cgsc.contentdm.oclc.org/digital/api/collection/p4013coll3/id/3104/download#page=63"];
  const clark = "Clark’s Missouri volunteer battalion";
  const rangers = "McCulloch’s and Gray’s Texas Mounted Volunteers";
  const rocket = "Ordnance Department Rocket and Mountain Howitzer Battery";
  const steptoe = "Steptoe’s Field Battery, 3rd U.S. Artillery";
  const ordinal = ["","1st","2nd","3rd","4th"];
  const company = (letter,n) => "Company " + letter + ", " + ordinal[n] + " U.S. Artillery";

  function origin(code,key,name) {
    // Price’s campaign report, p. 13. Lt. Dyer was a regular officer,
    // but the men serving these guns belonged to Clark’s battalion.
    if (code === "US" && key === "art-det" &&
        (name === "Dyer’s battery" || name === "Mountain howitzer battery")) return "MO";
    return code;
  }

  function register(roster, records) {
    const source = battle => records.find(r => r.battle === battle)?.sources[0];
    function add(code,from,to,title,key,detail,ref,parentName) {
      const state = roster.states[code];
      const owner = parentName && state.units.find(([a,b,n]) => a <= from && to <= b && n === parentName);
      if (!ref || (parentName && !owner)) return;
      let row = state.units.find(([a,b,n]) => a <= to && b >= from && n === title);
      if (!row) {
        let index = roster.sources.findIndex(s => s[1] === ref[1]);
        if (index < 0) index = roster.sources.push(ref) - 1;
        const service = code !== "US" ? "Volunteers" : key.startsWith("art-") ? "Artillery" : "Cavalry";
        row = [from,to,title,service,detail,key,index,1];
        state.units.push(row);
      }
      if (owner) parents.set(row,owner);
    }

    // Show a named battery once in each year in which these campaign
    // records identify it. Its letter remains the same across commands.
    function battery(letter,n,from,to,note,ref=artillery(n)) {
      add("US",from,to,company(letter,n),"art-co-"+letter+"-"+n,note,ref,ordinal[n]+" U.S. Artillery");
    }
    battery("K",1,1846,1847,"Lt. William Mackall led Capt. Francis Taylor’s battery at Monterrey. The field order lists both names for the same company.",veracruz);
    battery("I",1,1847,1847,"Capt. John B. Magruder’s company became a light battery after Cerro Gordo.",batteries);
    battery("A",2,1846,1847,"Capt. James Duncan’s light company fought along the Rio Grande and with Scott’s army in 1847.");
    battery("H",2,1846,1846,"Capt. Swartwout’s company garrisoned Reynosa during Taylor’s advance.");
    battery("I",2,1846,1846,"Capt. Lowd’s company served the heavy guns at Fort Texas and remained on the Rio Grande.");
    battery("C",3,1846,1847,"Lt. Randolph Ridgely took command after Maj. Samuel Ringgold fell at Palo Alto. Capt. Braxton Bragg transferred to this company in November 1846.");
    battery("E",3,1846,1847,"Braxton Bragg led the company at Fort Texas and Monterrey. Capt. Thomas W. Sherman commanded it at Buena Vista.");
    add("US",1847,1847,steptoe,"art-co",
      "The 3rd Artillery furnished the men for Capt. Edward Steptoe’s field battery. Dillon’s Veracruz roster gives no company letter.",
      veracruz,"3rd U.S. Artillery");
    battery("B",4,1846,1847,"Capt. John M. Washington led the light battery with Wool’s force. Lt. John O’Brien commanded its advanced section at Buena Vista.");
    battery("G",4,1847,1847,"Capt. Simon H. Drum’s company took up captured guns at Contreras and fought with them in the attack on Mexico City.");
    add("US",1846,1847,"Webster’s Company, 1st U.S. Artillery","art-co",
      "Capt. Webster’s company served heavy howitzers at Monterrey and later guarded Saltillo.",
      source("Battle of Buena Vista"),"1st U.S. Artillery");
    add("US",1847,1847,rocket,"art-co",
      "George H. Talcott commanded the Ordnance battery. Lt. Jesse Reno led a section with rockets and mountain howitzers.",
      ["Paul Olejar · Rockets in Early American Wars, Military Affairs, 1946",
        "https://penelope.uchicago.edu/Thayer/E/Journals/Military_Affairs/10/4/Rockets_in_Early_American_Wars%2A.html"]);

    add("KY",1846,1846,"Williams’s Kentucky Cavalry Company","cav-co",
      "Capt. John S. Williams’s separate company joined Wool’s Army of the Center. The October return lists 90 men.",
      ["Kentucky National Guard · Military History of Kentucky, Mexican War","https://kynghistory.ky.gov/Media/Publications/DMA/MilitaryHistoryKY1939AnlRpt.pdf#page=82"]);
    add("TX",1846,1847,"McCulloch’s Texas Rangers","cav-co",
      "Ben McCulloch led the company at Monterrey. The October muster combines his company and Gray’s. The Buena Vista order lists 27 scouts.",
      source("Battle of Buena Vista"),rangers);
    add("MO",1846,1847,"Hudson’s Laclede Rangers","cav-co",
      "Capt. Thomas Hudson’s mounted company accompanied the Army of the West and supported the howitzers at Sacramento.",west);
    add("NM",1847,1847,"St. Vrain’s Santa Fe Mounted Volunteers","cav-co",
      "Capt. Ceran St. Vrain led the volunteers in Price’s January and February operations at Cañada, Embudo and Taos.",
      source("Battle of Pueblo de Taos"));
  }

  const regularBatteries = new Map([
    ["Taylor’s battery",company("K",1)], ["Taylor’s light battery",company("K",1)], ["Mackall’s battery",company("K",1)],
    ["Magruder’s field battery",company("I",1)], ["Duncan’s field battery",company("A",2)],
    ["Lowd’s battery",company("I",2)], ["Steptoe’s battery",steptoe],
    ["Steptoe’s field battery",steptoe], ["Washington’s artillery company",company("B",4)],
    ["Drum’s battery",company("G",4)], ["Webster’s battery","Webster’s Company, 1st U.S. Artillery"],
    ["Webster’s company, 1st U.S. Artillery","Webster’s Company, 1st U.S. Artillery"],
    ["Talcott’s battery",rocket], ["Reno’s mountain howitzers",rocket]
  ]);
  function match(roster,y,code,key,name,table) {
    if (!/^(art|cav)-/.test(key)) return null;
    code = origin(code,key,name);
    const active = (roster.states[code]?.units || []).filter(([a,b]) => a <= y && y <= b);
    function unique(test) {
      const found = active.filter(test);
      return found.length === 1 ? found[0] : null;
    }
    const title = n => unique(row => row[2] === n);
    const marker = k => unique(row => row[5] === k);
    const exact = unique(row => row[2] === name && row[5] === key);
    if (exact) return exact;

    const [arm,size,id,parent] = key.split("-");
    if (code === "US") {
      if (arm === "art" && regularBatteries.has(name)) return title(regularBatteries.get(name));
      if (name === "Heavy battery" && ["Battle of Palo Alto","Battle of Resaca de la Palma"].includes(table?.battle))
        return marker("art-reg-3");
      if (name === "Love’s battery" || (name === "Mountain howitzer section" && table?.battle === "Battle of San Pasqual"))
        return marker("cav-reg-1");
      // The final number identifies the parent in co-G-1, co--1 and
      // det--1. A numbered siege position such as art-co-1 has no parent.
      if (["co","det"].includes(size) && parent) return marker(arm+"-reg-"+parent);
      if (arm === "cav" && size === "det" && id && name.split(" · ")[0] === ordinal[Number(id)]+" U.S. Dragoons")
        return marker("cav-reg-"+id);
    } else if (code === "MO") {
      if (arm === "art" && ["Clark’s battery","Weightman’s howitzer section","Missouri howitzer section",
          "Dyer’s battery","Mountain howitzer battery","Missouri artillery detachment"].includes(name)) return title(clark);
      if (arm === "cav" && (size === "co" || size === "bn") && parent) return marker("cav-reg-"+parent);
      if (["Reid’s mounted party","Reid’s company","Parsons’s company"].includes(name)) return marker("cav-reg-1");
      if (name === "Hudson’s company") return title("Hudson’s Laclede Rangers");
      if (name === "McNair’s Missouri horse") return title("Ralls’s Missouri Mounted Volunteer Regiment");
    } else if (code === "NM") {
      if (name === "Santa Fe Mounted Volunteers") return title("St. Vrain’s Santa Fe Mounted Volunteers");
      if (name === "Hassendeubel’s battery") return title("Santa Fe horse battalion");
    } else if (code === "KY" && name === "Kentucky cavalry company") {
      return title("Williams’s Kentucky Cavalry Company");
    } else if (code === "TN" && name === "Tennessee mounted detachment" && y === 1847) {
      return title("1st Tennessee Mounted Volunteers");
    } else if (code === "NY" && key === "cav-co-D-1" && name === "Company D, New York Volunteers") {
      return title("Stevenson’s New York Volunteer Regiment");
    }
    return null;
  }
  return {register, match, origin, parent:row => parents.get(row) || null};
})();
