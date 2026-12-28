(() => {
  "use strict";
  const byId = (id) => document.getElementById(id);
  const query = byId("match"), type = byId("type");
  const normalized = (s) => s.toLowerCase().replace(/(\d+)(st|nd|rd|th|d)\b/g, "$1").trim();
  const cards = Array.from(document.querySelectorAll(".division"), (card) => ({
    card, title: normalized(card.id + " " + card.querySelector("b").textContent),
    units: Object.entries(JSON.parse(card.dataset.units)),
    caption: card.querySelector("em").textContent, url: card.getAttribute("href"),
  }));
  function update() {
    const term = normalized(query.value);
    const matches = (name) => name.includes(term) && (!/^\d/.test(term) ||
      name.split(/[^a-z0-9]+/).some((part) => part === term.split(" ")[0]));
    let count = 0;
    for (const { card, title, units, caption, url } of cards) {
      const division = matches(title);
      const hits = division ? [] : units.filter(([, name]) => matches(normalized(name)));
      const target = hits.length === 1 ? hits[0] : null;
      card.hidden = (type.value && type.value !== card.dataset.group) || !(division || hits.length);
      card.href = target ? url + "#unit-" + target[0] : url;
      card.querySelector("em").textContent = target ? target[1] + " →" : caption;
      if (!card.hidden) count++;
    }
    byId("count").textContent = count + (count === 1 ? " division" : " divisions");
    byId("empty").hidden = count !== 0;
  }
  document.querySelector(".finder").hidden = false;
  query.addEventListener("input", update);
  type.addEventListener("change", update);
  byId("clear").onclick = () => {
    type.value = query.value = "";
    update();
    query.focus();
  };
  window.addEventListener("pageshow", update);
  update();
})();
