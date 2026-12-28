// Use the chart itself as the roster so direct links also work without scripting.
(() => {
  const board = document.querySelector(".unit-board");
  if (!board || !window.HTMLDialogElement?.prototype.showModal) return;

  const division = board.querySelector(".headquarters .unit");
  const lineage = document.querySelector('.top-nav a[href^="../interwar/"]');
  const viewer = document.createElement("dialog");
  viewer.className = "unit-viewer";
  viewer.id = "unit-viewer";
  viewer.setAttribute("aria-labelledby", "roster-name");
  document.body.append(viewer);

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function children(unit) {
    if (unit === division) {
      return [...document.querySelectorAll(".command > h3 > .unit, .troops > li > .unit:first-child")];
    }
    const heading = unit.parentElement.matches("h3") ? unit.parentElement : unit;
    const list = heading.nextElementSibling;
    const result = list?.matches("ul") ? [...list.querySelectorAll(":scope > li > a")] : [];
    // Support regiments can have successive battalion headings in one division troops cell.
    if (unit.matches(".troops > li > .unit:first-child")) {
      result.push(...unit.parentElement.querySelectorAll(":scope > .unit:not(:first-child)"));
    }
    return result;
  }

  const parents = new Map();
  const rosters = new Map();
  const name = unit => unit.querySelector("span").firstChild.textContent.trim();
  const isUnit = link => link.classList.contains("unit");
  const plainClick = event => !(event.ctrlKey || event.shiftKey || event.metaKey || event.altKey);

  function tile(link) {
    const item = element("a", isUnit(link) ? "roster-unit" : "roster-card");
    item.href = link.href;
    item.setAttribute("aria-haspopup", "dialog");
    if (link.hasAttribute("aria-label")) item.setAttribute("aria-label", link.getAttribute("aria-label"));
    const icon = link.querySelector("img").cloneNode();
    icon.loading = "lazy";
    item.append(icon, link.querySelector("span").cloneNode(true));
    item.addEventListener("click", event => {
      if (!plainClick(event)) return;
      event.preventDefault();
      if (isUnit(link)) show(link);
      else link.click();
    });
    return item;
  }

  function show(unit) {
    const context = element("header", "roster-header");
    const close = element("button", "roster-close", "×");
    close.setAttribute("aria-label", "Close");
    close.onclick = () => viewer.close();
    const marker = element("a", "roster-marker");
    marker.href = unit.href;
    marker.target = "_blank";
    marker.rel = "noopener";
    marker.setAttribute("aria-label", "Open " + name(unit) + " marker in a new tab");
    marker.append(unit.querySelector("img").cloneNode());
    const title = element("div", "roster-title");
    const parent = parents.get(unit);
    if (parent) {
      const back = element("button", "roster-back", "← " + name(parent));
      back.onclick = () => show(parent);
      title.append(back);
    }
    const heading = element("h2", "", name(unit));
    heading.id = "roster-name";
    title.append(heading);
    if (lineage) {
      const link = element("a", "", "Interwar lineage");
      link.href = lineage.href + "#unit-" + unit.href.split("/").pop().replace(/\.png$/, "");
      title.append(link);
    }
    context.append(marker, title, close);
    const body = element("div", "roster-body");
    const group = rosters.get(unit);
    const direct = group.filter(item => !isUnit(item));
    const commands = group.filter(isUnit);
    if (direct.length) {
      const row = element("div", "roster-direct");
      row.append(...direct.map(tile));
      body.append(row);
    }
    if (commands.length) {
      const grid = element("div", "roster-columns");
      for (const command of commands) {
        const column = element("div", "roster-column");
        column.append(tile(command));
        if (unit !== division) column.append(...rosters.get(command).map(tile));
        grid.append(column);
      }
      body.append(grid);
    }
    viewer.replaceChildren(context, body);
    if (!viewer.open) viewer.showModal();
    viewer.scrollTop = 0;
    close.focus({ preventScroll: true });
  }

  for (const unit of document.querySelectorAll(".unit-board .unit, .troops .unit")) {
    const group = children(unit);
    rosters.set(unit, group);
    for (const sub of group.filter(isUnit)) parents.set(sub, unit);
    if (!group.length) continue;
    unit.setAttribute("aria-haspopup", "dialog");
    unit.setAttribute("aria-controls", viewer.id);
    unit.addEventListener("click", event => {
      if (!plainClick(event)) return;
      event.preventDefault();
      show(unit);
    });
  }
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
})();
