"use strict";
(() => {
  const entries=DEIndex.divisions.filter(d=>d.patch);
  document.getElementById("intro").innerHTML=`<span class="kicker">Germany · ${DEIndex.year}</span>
    <h1>Division insignia</h1>
    <p class="hint">The charts use emblems as unit identifiers. Designs could change between campaigns. The same formation may appear under more than one designation. A branch abbreviation replaces an unverified emblem.</p>`;
  const root=document.getElementById("roster");
  root.classList.add("formation-grid");
  root.style.marginTop="1.5rem";
  for(const d of entries) {
    const [,source,author,license]=d.emblem||[];
    const rights=license?.startsWith("CC BY-SA")?
      `<a href="https://creativecommons.org/licenses/by-sa/${license.split(" ").pop()}/">${license}</a>`:license;
    const el=document.createElement("article");
    el.className="credit";
    el.id=d.id;
    el.innerHTML=`<img loading="lazy" src="${d.patch}" alt=""><div>
      <a href="${d.link}">${d.title}</a>
      <p>${source?`<a href="${source}">${source.includes("panzerworld.com")?"Panzerworld":"Wikimedia Commons"}</a> · ${rights}`:"Unit Markers · DEU / WWII"}</p></div>`;
    if (author) {
      const p=document.createElement("p");
      p.textContent=author;
      el.lastElementChild.append(p);
    }
    root.append(el);
  }
  document.getElementById("notes").innerHTML='<a href="https://panzerworld.com/german-unit-insignia">German unit insignia and dates of use</a>';
})();
