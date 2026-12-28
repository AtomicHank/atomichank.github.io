// Command trees and local Nafziger references shared by the U.S. field indexes.
(() => {
  "use strict";
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  function source([label, url]) {
    if (!/\.pdf(?:#page=\d+)?$/i.test(url) || /^(https?:|file:)/i.test(url)) return [label, url];
    const [file, page] = url.split("#");
    if (location.protocol !== "file:") return [label + " · " + file, null];
    const base = "file:///Y:/Wargaming/Force%20Structure/Nafziger/" + (/^84[67]u[a-z]{3}\.pdf$/i.test(file)
      ? "Nafziger_2021_1816-1900/Pt_I_1816-1900/" : "1800-1899/");
    return [label, base + encodeURIComponent(file) + (page ? "#" + page : "")];
  }
  // Keep the command path on every search result, even if its parent is collapsed.
  function order(chart, table, unitCard, marker, origins) {
    chart.classList.add("us-states","field-order");
    const controls = el("div", "", "us-controls");
    const search = el("input");
    search.type = "search";
    search.placeholder = "Find a unit, state or commander";
    search.value = new URLSearchParams(location.search).get("unit") || "";
    search.setAttribute("aria-label",search.placeholder);
    const state = el("select");
    state.setAttribute("aria-label","Filter by origin");
    state.add(new Option("All origins",""));
    const codes = new Set(table.groups.flatMap(([,units]) => units.map(u=>u[2].split(":")[0])));
    for (const [code,f] of Object.entries(origins)) {
      if (codes.has(code)) state.add(new Option(f.name,code));
    }
    const expand = el("button","Expand all");
    const reset = el("button","Reset");
    const status = el("p","","us-state-count");
    status.setAttribute("role","status");
    const campaign = window.usOrders.periodFor(table.era);
    if (!campaign) controls.append(state);
    controls.append(search,reset,expand);
    const tree = el("div");
    chart.append(controls,status,tree);
    const normalize = s => s.toLowerCase().replace(/['’.,]/g,"").trim();
    function drawResults() {
      const words = normalize(search.value).split(/\s+/);
      const groups = new Map();
      let count = 0;
      let hasRegiment = false;
      for (const [groupIndex,[path,units]] of table.groups.entries()) {
        const matches = units.filter(([name,detail,id]) => {
          if (state.value && !id.startsWith(state.value+":")) return false;
          const text = normalize([...path,name,detail,id].join(" "));
          return words.every(w => text.includes(w) && (!/^\d+(st|nd|rd|th)$/.test(w) || text.split(/\s+/).includes(w)));
        });
        if (!matches.length) continue;
        count += matches.length;
        if (matches.some(row=>/-reg\b/.test(row[2]))) hasRegiment = true;
        if (!groups.has(path[0])) groups.set(path[0],[]);
        groups.get(path[0]).push([path,matches,groupIndex]);
      }
      tree.replaceChildren();
      const hint = campaign ? "Select a unit to see its organization or marker." :
        hasRegiment ? "Select a regiment to see its organization." : "Select a unit to enlarge its card.";
      status.textContent = count ? count + (count===1 ? " unit entry" : " unit entries") + " · " + hint : "No matching units. Try another spelling or reset the filters.";
      expand.hidden = groups.size < 2;
      for (const [name,sections] of groups) {
        const group = el("details","","us-state");
        const summary = el("summary",name);
        summary.append(el("span",String(sections.reduce((sum,[,a]) => sum+a.length,0))));
        group.append(summary);
        function populate() {
          if (!group.open || group.childElementCount>1) return;
          let last = "";
          for (const [path,units,groupIndex] of sections) {
            const block = el("section","","us-command");
            const branch = path.slice(1,-1).join(" / ");
            if (branch && branch!==last) block.append(el("h3",branch));
            last = branch;
            if (path.length>1) block.append(el("h4",path.at(-1)));
            const grid = el("div","","us-units");
            for (const row of units) {
              const [title,detail,id,page,,reference] = row;
              const pdf = page ? source(["Nafziger · PDF page " + page, table.file + "#page=" + page]) : reference || table.sources.at(-1);
              const entry = groupIndex + "." + table.groups[groupIndex][1].indexOf(row);
              const [code,key] = id.includes(":") ? id.split(":") : ["",id];
              const origin = campaign ? campaign.returns.origin(code,key,title) : code;
              grid.append(unitCard(title, detail, marker(origin === code ? id : origin+":"+key,title), path.join(" / "), detail, pdf, null, entry));
            }
            block.append(grid);
            group.append(block);
          }
        }
        group.ontoggle = () => {
          populate();
          if (group.isConnected) expand.textContent = tree.querySelector("details:not([open])") ? "Expand all" : "Collapse all";
        };
        group.open = !tree.children.length || groups.size<=2 || !!state.value || !!search.value.trim();
        populate();
        tree.append(group);
      }
    }
    expand.onclick = () => {
      const open = !!tree.querySelector("details:not([open])");
      for (const group of tree.children) group.open = open;
    };
    reset.onclick = () => { state.value = search.value = ""; drawResults(); };
    state.onchange = search.oninput = drawResults;
    drawResults();
  }
  window.usField = {order,source};
})();
