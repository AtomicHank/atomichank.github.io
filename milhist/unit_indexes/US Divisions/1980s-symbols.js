// Draw counters for units without a matching PNG in the 1989 collection.
// The order of battle and all unit names remain in the page itself.
(() => {
  const units = document.querySelectorAll("[data-symbol]");
  if (!units.length) return;

  const infantry = '<path d="M62 202l236 153M62 355l236-153"/>';
  const armor = '<rect x="78" y="235" width="204" height="84" rx="42"/>';
  const aviation = '<path fill="currentColor" stroke="none" d="M110 240v80l140-80v80z"/>';
  const artillery = '<circle cx="180" cy="277" r="29" fill="currentColor" stroke="none"/>';
  const symbols = {
    infantry, armor, aviation, artillery,
    mechanized: infantry + armor,
    "self-propelled": armor + artillery,
    "air-defense": '<path d="M60 355c0-72 240-72 240 0"/>',
    engineer: '<path d="M108 312v-68h144v68m-72-68v52"/>',
    support: '<path d="M60 327h240"/>',
    medical: '<path d="M180 202v153M62 278h236"/>',
    maintenance: '<path d="M108 299h144m-120 0v-47m96 47v-47"/>',
    supply: lettering("S&amp;T", 309, 88),
    aircraftMaintenance: aviation + '<path d="M108 334h144m-120 0v-20m96 20v-20"/>',
    chemical: '<path d="M138 323c0-118 91-91 91-76s-15 13-21 2M222 323c0-118-91-91-91-76s15 13 21 2"/>',
    signal: '<path d="M64 321l100-59v32l132-62"/>',
    militaryPolice: lettering("MP"),
    intelligence: lettering("MI"),
    training: lettering("TNG", 311, 92),
    cavalry: aviation + lettering("R", 234, 48),
    attack: aviation + lettering("A", 234, 48),
  };

  function lettering(text, y = 321, size = 114) {
    return `<text x="180" y="${y}" stroke="none" fill="currentColor" font-size="${size}">${text}</text>`;
  }

  // Alternate rows of six and five stars in the flag's canton.
  const stars = Array.from({ length: 9 }, (_, row) =>
    Array.from({ length: 6 - row % 2 }, (_, column) =>
      `<path transform="translate(${6 + column * 12 + row % 2 * 6} ${5 + row * 5.75})" d="M0-3.1l1 2.2h2.3L1.4.6l.6 2.1L0 1.4l-2 1.3.6-2.1-1.9-1.5H-1z"/>`
    ).join("")
  ).join("");

  const flag = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  flag.setAttribute("width", "0");
  flag.setAttribute("height", "0");
  flag.style.position = "absolute";
  flag.innerHTML = `<defs><g id="counter-flag">
    <path fill="white" d="M0 0h180v97.5H0z"/>
    <path stroke="#bf0a30" stroke-width="7.5" d="M0 3.75h180M0 18.75h180M0 33.75h180M0 48.75h180M0 63.75h180M0 78.75h180M0 93.75h180"/>
    <path fill="#002868" d="M0 0h72v52.5H0z"/>
    <g fill="white">${stars}</g>
  </g></defs>`;
  document.body.append(flag);

  const patch = document.querySelector(".patch");
  const viewer = document.createElement("dialog");
  viewer.className = "symbol-viewer";
  viewer.setAttribute("aria-labelledby", "symbol-name");
  viewer.innerHTML = '<h2 id="symbol-name"></h2><form method="dialog"><button>Close</button></form>';
  document.body.append(viewer);

  for (const unit of units) {
    const { symbol, echelon, left, right } = unit.dataset;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 360 360");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `
      <rect width="360" height="360" fill="#30318c"/>
      <use href="#counter-flag" x="178" y="4"/>
      <image x="4" y="4" width="138" height="138"/>
      <g text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" color="#231f20">
        <text x="180" y="192" fill="currentColor" font-size="70"></text>
        <g stroke="currentColor" stroke-width="9" fill="none">
          <rect x="62" y="202" width="236" height="153" fill="#82dcf5"/>
          ${symbols[symbol]}
        </g>
        <text x="29" y="356" fill="white" font-size="${left.length > 2 ? 32 : 52}"></text>
        <text x="331" y="356" fill="white" font-size="${right.length > 2 ? 32 : 52}"></text>
      </g>`;
    svg.querySelector("image").setAttribute("href", patch.getAttribute("src"));
    const [size, unitNumber, parentNumber] = svg.querySelectorAll(":scope > g > text");
    size.textContent = echelon;
    unitNumber.textContent = left;
    parentNumber.textContent = right;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "unit";
    button.setAttribute("aria-haspopup", "dialog");
    button.append(svg, ...unit.childNodes);
    unit.replaceWith(button);
    button.addEventListener("click", () => {
      viewer.querySelector("h2").textContent = button.querySelector("span").textContent;
      viewer.querySelector("svg")?.remove();
      viewer.prepend(svg.cloneNode(true));
      viewer.showModal();
    });
  }
})();
