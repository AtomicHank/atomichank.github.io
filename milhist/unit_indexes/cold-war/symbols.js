"use strict";
(function (cw) {
  // The 1959 flag is the only one-year flag in this series. The markers
  // use the flag in force at the end of the selected calendar year.
  const flag49 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 247 130">
    <rect width="247" height="130" fill="white"/>
    <path d="M0 5H247M0 25H247M0 45H247M0 65H247M0 85H247M0 105H247M0 125H247" stroke="#b31942" stroke-width="10"/>
    <rect width="99" height="70" fill="#0a3161"/>
    <defs><path id="s" fill="white" d="M0-4 2.35 3.24-3.8-1.24H3.8L-2.35 3.24Z"/></defs>
    ${Array.from({length:49},(_,i)=>`<use href="#s" x="${7+13*(i%7)+6*(Math.floor(i/7)%2)}" y="${5+10*Math.floor(i/7)}"/>`).join("")}</svg>`;
  const flag = y => y < 1959 ? "flags/united-states-48.svg" : y > 1959 ? "flags/united-states.png" :
    "data:image/svg+xml," + encodeURIComponent(flag49);
  cw.parentNumber = name => parseInt(name) || name.match(/Battalion (\d+)\b/)?.[1] || "";
  const cross = '<path d="M18 56L82 98M18 98L82 56"/>';
  const track = '<rect x="26" y="69" width="48" height="16" rx="8"/>';
  const symbols = {
    infantry:cross, armor:track, mechanized:cross+track,
    stryker:cross+'<g fill="black"><circle cx="38" cy="90" r="2.5"/><circle cx="50" cy="90" r="2.5"/><circle cx="62" cy="90" r="2.5"/></g>',
    aviation:'<path d="M25 70L43 77 25 84M75 70L57 77 75 84M22 77H78"/>',
    artillery:'<circle cx="50" cy="77" r="7" fill="black"/>',
    mortar:'<circle cx="50" cy="77" r="7" fill="black"/>',
    cavalry:'<path d="M18 98L82 56"/>',
    signal:'<path d="M23 88L47 68 51 85 77 66"/>',
    medical:'<path d="M50 56V98 M18 77H82" stroke-width="5"/>',
    engineer:'<path d="M31 85V69H69V85 M50 69V85"/>',
    maintenance:'<path d="M30 84A20 20 0 0 1 70 84M37 84A13 13 0 0 1 63 84M30 84H37M63 84H70"/>',
    support:'<path d="M18 65H82M18 89H82"/>',
    weapons:cross, training:'<text x="50" y="84" font-size="21" stroke="none" fill="black">T</text>'
  };
  function grade(level) {
    const n = {army:4,corps:3,division:2,brigade:1,regiment:3,battalion:2,company:1,platoon:3,squad:1}[level] || 1;
    const xs = ["army","corps","division","brigade"].includes(level);
    const dots = ["platoon","squad"].includes(level);
    return Array.from({length:n},(_,i)=>{
      const x = 50 + (i-(n-1)/2)*(xs ? 15 : 7);
      if (dots) return `<circle cx="${x}" cy="48" r="2.3" fill="black" stroke="none"/>`;
      return xs ? `<path d="M${x-7} 36l14 16m0-16l-14 16"/>` : `<path d="M${x} 36v16"/>`;
    }).join("");
  }
  const brigadeCodes = {Infantry:"IB",Airborne:"IB",Cavalry:"CB",Armored:"AB",Engineer:"EB"};
  // These Guard brigades continued to wear the insignia of former divisions.
  const retained = {"27IB":"27ID","30IB":"30ID","31AB":"31ID","32IB":"32ID","33IB":"33ID","41IB":"41ID"};
  function insignia(r,y) {
    if (r.id) return r.id;
    if (r.name==="U.S. Army Reserve Command") return "USARC";
    if (r.name==="45th Field Artillery Brigade") return "45FA";
    if (r.name==="100th Battalion, 442nd Infantry") return "442IR";
    if (/^81st (Heavy|Armored|Stryker) Brigade/.test(r.name)) return "81IB";
    if (/^172nd Stryker Brigade/.test(r.name)) return "172IB";
    if (/^278th Armored Cavalry Regiment/.test(r.name)) return "278ACR";
    if (r.name === "Seventh Army") return "7A";
    if (y >= 1977) {
      if (r.name === "Berlin Brigade") return "Berlin";
      if (r.name === "U.S. Army Europe and Seventh Army") return "USAREUR";
      if (/Special Forces Group/.test(r.name)) return "SFG";
      if (y >= 1984 && /^75th .*Ranger/.test(r.name)) return "75R";
      if (r.type === "cavalryRegiment") return parseInt(r.name) + "ACR";
    }
    const brigade = /^(\d+)(?:st|nd|rd|th) (Infantry|Airborne|Cavalry|Armored|Engineer) Brigade/.exec(r.name);
    if (brigade) {
      const id = brigade[1] + brigadeCodes[brigade[2]];
      return y >= 1977 ? retained[id] || id : id;
    }
  }
  function marker(r,y,level,role,left,right="") {
    const patch = cw.patches[insignia(r,y)];
    const txt = (x,tag) => `<text x="${x}" y="97" font-size="${String(tag).length>=3?7:10}">${tag}</text>`;
    return `<span class="cw-mark" aria-hidden="true">
      ${patch ? `<img class="patch" alt="" src="${patch}">` : ""}
      ${level === "platoon" ? "" : `<img class="national" alt="" src="${flag(y)}">`}
      <svg viewBox="0 0 100 100" font-family="Arial,sans-serif" font-weight="700" text-anchor="middle">
        <g fill="none" stroke="#000" stroke-width="2.6">${grade(level)}
          <rect x="18" y="56" width="64" height="42" fill="#87d6f5"/>${symbols[["attack","scout"].includes(role) ? "aviation" : role] || ""}
        </g><g fill="white">${txt(8,left)}${txt(92,right)}</g>
      </svg></span>`;
  }
  function symbol(r,y,name,role,level) {
    const numbers = name.match(/\d+/g) || [];
    const code = /Headquarters/.test(name) ? "HQ" : (name.match(/(?:Command|Regiment|Battle Group|Battalion) ([A-E])$/) || [])[1];
    return marker(r,y,level || cw.echelon(name),role,code || numbers[0] || "",numbers[1] || "");
  }
  // Diagrams are organizational illustrations, not strength returns.
  function diagram(r,y,c,parent) {
    if (c.picture) return `<img class="dated-company" src="${c.picture}" alt="${c.name} · ${parent}">`;
    if (y >= 1977) return cw.lateDiagram(r,y,c,parent);
    const early = y < 1963;
    const jeep = early ? "Willys_MB" : "M151A2_Jeep";
    const truck = y < 1953 ? "CCKW" : "M35A2_Cargo";
    const carrier = y < 1961 ? "M3_Halftrack" : "M113";
    const tank = y < 1951 ? "M4A3E8_Sherman" : y < 1955 ? "M46_Patton" : y < 1965 ? "M48A5_Patton" : "M60A3_Patton";
    const gun = y < 1960 ? "M1919A6" : "M60_Machine_Gun";
    const radio = early ? "SCR_300" : "M35A2_Radio_Shelter";
    const eq = key => `<img src="cold-war/sil/${key}.png" alt="">`;
    const men = n => `<span class="crew">${eq("GI_1944").repeat(n)}</span>`;
    const sections = [];
    function part(label,role,items) {
      const badge = marker({},y,"platoon",role,sections.length+1,c.tag);
      sections.push(`<div class="platoon"><div>${badge}<strong>${label}</strong></div>${items.map(([item,count])=>
        `<div class="kit">${item ? eq(item) : ""}${men(count)}</div>`).join("")}</div>`);
    }
    const line = (label,role,items,count=3)=>{
      for(let i=1;i<=count;i++) part(`${cw.ordinal(i)} ${label}`,role,items);
    };
    const role = c.role;
    let note = "Silhouettes show representative personnel and equipment. Quantities are illustrative.";
    if (role === "infantry" || role === "mechanized" || role === "training") {
      const bg = /Battle Group/.test(parent);
      const count = bg && (r.rifles === 4 || (!r.rifles && y < 1959)) ? 4 : 3;
      const mech = role === "mechanized";
      line(role === "training" ? "Training Platoon" : "Rifle Platoon",role,Array(3).fill([mech ? carrier : "",mech ? 5 : 8]),count);
      if (role !== "training") part("Weapons Platoon","weapons",[[early ? gun : "M27_105mm_RR",3],["81mm_Mortar",3]]);
      note = "Squads, vehicles and crews illustrate the organization. Actual strengths varied.";
    } else if (role === "armor") {
      line("Tank Platoon",role,Array(5).fill([tank,3]));
    } else if (role === "artillery" || role === "mortar") {
      const piece = role === "mortar" ? (y < 1953 ? "4p2in_M2" : "M30_107mm_Mortar") : y >= 1965 && ["armor","mechanized"].includes(r.type) ? "M109" : "M101A1_Howitzer";
      line("Firing Platoon",role,Array(3).fill([piece,4]),2);
      part("Ammunition","support",[[truck,3],[truck,3]]);
    } else if (role === "weapons") {
      part("Mortars","mortar",[["81mm_Mortar",4],["81mm_Mortar",4]]);
      part("Weapons teams","infantry",[[gun,3],[early ? "M20_Bazooka" : "M27_105mm_RR",3]]);
      part("Transport","support",[[jeep,3],[truck,3]]);
    } else if (role === "cavalry") {
      line("Reconnaissance Platoon",role,[[jeep,3],[jeep,3],[y < 1948 ? jeep : tank,3]]);
    } else if (role === "attack" || role === "scout") {
      const flights = role === "attack" ?
        [["Attack","AH-1F_Cobra",7],["Attack","AH-1F_Cobra",7],["Attack","AH-1F_Cobra",7],["Scout","OH-58A_Kiowa",12]] :
        [["Scout","OH-58A_Kiowa",10],["Attack","AH-1F_Cobra",9],["Reconnaissance","UH-1H_Iroquois",5]];
      for (const [label,aircraft,n] of flights) {
        part(`${label} Platoon · ${n} ${aircraft.split("_")[0].slice(0,-1)}`,"aviation",[[aircraft,2]]);
      }
      note = "The figures give aircraft per platoon in June 1975. Each silhouette represents an aircraft type.";
    } else if (role === "aviation") {
      line("Flight","aviation",Array(2).fill([y < 1963 ? "H13_Sioux" : "UH-1H_Iroquois",3]),2);
      part("Ground Support","support",[[truck,4]]);
    } else if (role === "engineer") {
      line("Engineer Platoon",role,[[truck,5],["D7_Cable_Dozer_WWII",3]]);
    } else if (role === "signal") {
      line("Signal Platoon",role,[[radio,3],[jeep,3]],2);
    } else if (role === "maintenance") {
      part("Recovery",role,[[early?"M32_TRV":"M88A1_Recovery",3]]);
      part("Repair",role,[[truck,4],[truck,4]]);
    } else if (role === "medical") {
      part("Treatment",role,[["",6],["",6]]);
      part("Evacuation",role,Array(3).fill([early ? "WC54":"M113_MED",2]));
    } else if (role === "support") {
      line("Transport Platoon",role,Array(3).fill([truck,2]));
    } else {
      part("Command","headquarters",[[early ? jeep : "M577A2_Command_Post",4]]);
      part("Communications","signal",[[radio,3]]);
      part("Supply","support",[[truck,4]]);
    }
    return `<div class="cw-diagram"><div class="company-head">${marker(r,y,"company",role,c.tag,parseInt(parent)||"")}
      <div><strong>${c.name}</strong><span>${parent}</span></div><div class="hq"><b>HQ</b>${eq(jeep)}${men(3)}</div></div>
      <div class="platoons">${sections.join("")}</div></div><p>${note}</p>`;
  }
  Object.assign(cw,{marker,symbol,flag,diagram});
})(window.coldWar);
