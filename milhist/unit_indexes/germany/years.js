(() => {
  const year = new URLSearchParams(location.search).get("year");
  const cards = [...document.querySelectorAll(".year")];
  const selected = cards.find(card => card.querySelector("strong").textContent === year);
  if (!selected) return;

  const museum = "https://encyclopedia.ushmm.org/content/en/article/";
  const timeline = museum + "timeline-of-the-german-military-and-the-nazi-regime";
  const expansion = museum + "german-prewar-expansion";
  const war = museum + "world-war-ii-key-dates";
  const entries = {
    1933: ["Explore the seven infantry and three cavalry divisions of the Reichswehr. Follow an infantry regiment to the units it helped form in 1934.", timeline],
    1934: ["The Reichswehr expanded its seven infantry divisions into 21 commands. Browse them by garrison or cover name, or search by their later division numbers.", museum + "german-military-oaths"],
    1935: ["Germany restored conscription in March. The autumn rosters show the numbered divisions of the Wehrmacht, including its first three Panzer divisions.", timeline],
    1936: ["Follow the expansion to 36 infantry divisions, the new Rhineland garrisons and the reorganization of the mounted arm.", expansion],
    1937: ["Explore the four motorized infantry divisions, the light brigade and the changing mix of infantry, armor and cavalry.", "https://www.lexikon-der-wehrmacht.de/Gliederungen/Infanteriedivisionen/1ID-R.htm"],
    1938: ["Trace the integration of Austrian units after annexation and the growth of mountain, light, armored and airborne formations. Each entry gives the date of its roster.", expansion],
    1939: ["Explore German formations at the invasion of Poland on 1 September, the forces in the west and the units raised or reorganized later that year. Select a marker to see its order of battle.", war],
    1940: ["Explore the divisions of the western campaign and the formations raised or reorganized later in the year. Select a marker to see its order of battle.", war],
    1941: ["Browse divisions that served during 1941, including units raised or reorganized during the year. Select a marker to see its order of battle.", war],
    1942: ["Explore German formations during the summer offensive, the fighting in North Africa and the autumn reorganization of the Replacement Army. Select a marker to open the dated chart.", war, ["stalingrad"]],
    1943: ["Explore the formations at Stalingrad, in Tunisia and at Kursk, then trace the autumn reorganizations. Select a marker to open its dated chart.", war, ["stalingrad", "kursk"]],
    1944: ["Explore the German divisions of 1944, from the Normandy landings and the summer battles in the east to the autumn Volksgrenadier formations. Select a marker to open a dated chart.", war, ["normandy"]],
    1945: ["Trace the German Army from the January offensives through the surrender in May. Select a formation to see its regiments, battalions and companies.", war]
  };
  const [summary, source, maps = []] = entries[year];
  document.title = "German Army · " + year + " · Third Reich";
  document.querySelector(".trail a:last-child").removeAttribute("aria-current");
  document.querySelector(".trail").insertAdjacentHTML("beforeend", `<span aria-current="page">${year}</span>`);
  document.querySelector("header").innerHTML = `<div><span class="kicker">Third Reich · German Army</span>
    <h1>${year}</h1><p>${summary}</p></div>${selected.querySelector("img").outerHTML}`;
  document.getElementById("years").hidden = true;
  document.getElementById("records").hidden = false;
  document.getElementById("empty").hidden = Number(year)<=1945;
  document.getElementById("flags").innerHTML = `<a href="${source}">${source.startsWith(museum) ? "US Holocaust Memorial Museum" : "Lexikon der Wehrmacht"} · Historical context</a>`;
  if (maps.length) {
    document.getElementById("maps").innerHTML = "<h2>Battle maps</h2>" + maps.map(m =>
      `<a href="../../industrial/${m}.html">${m[0].toUpperCase() + m.slice(1)}</a>`).join(" · ");
  }
  document.querySelector(".links").innerHTML = '<a href="third-reich.html">All years</a>' + cards.map(card => {
    const date = card.querySelector("strong").textContent;
    return `<a href="?year=${date}"${card === selected ? ' aria-current="page"' : ''}>${date}</a>`;
  }).join("");
})();
