(async () => {
  "use strict";
  const division = window.divisionLineage;
  const { order, entries, markers, patch, name } = division;
  for (const [key, e] of Object.entries(entries)) e.key = key;
  const year = division.snapshot || "1918";
  const catalog = division.catalog || "Army Transformation";
  const home = division.home || "../army-transformation.html#lineages";
  const boardUrl = division.board || "../US%20Divisions/" + division.number + "ID_WWI.html";
  const assets = division.assets || "../US%20Divisions/1918/" + division.number + "ID/";
  const diagram = (id) => assets + id + ".png";
  const marker = (key) => markers[key] || diagram(key);
  const byId = (id) => document.getElementById(id);
  const el = (tag, text, cls) => {
    const e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };
  const section = (key) => {
    const a = el("a");
    a.href = key;
    return a;
  };

  const viewer = byId("viewer");
  function enlarge({ title, date, src, info, ref, diagram = false }) {
    byId("period").textContent = date;
    byId("unit-title").textContent = title;
    byId("symbol").src = src;
    byId("symbol").alt = title + (diagram ? " · organization diagram" : " · unit marker");
    byId("history").textContent = info || "";
    byId("history").hidden = !info;
    viewer.classList.toggle("diagram", diagram);
    const download = section(src);
    // Local browsers can ignore "download" when linking to another file on disk.
    if (download.protocol === "file:") {
      download.target = "_blank";
      download.rel = "noopener";
      download.textContent = "Open PNG ↗";
    } else {
      download.download =
        (date + "-" + title)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/-$/, "") + ".png";
      download.textContent = "Download PNG";
    }
    byId("downloads").replaceChildren(download);
    if (ref) {
      const source = section(ref);
      source.textContent = "Source record ↗";
      source.target = "_blank";
      source.rel = "noopener";
      byId("downloads").append(source);
    }
    viewer.showModal();
    viewer.scrollTop = 0;
  }
  viewer.onclick = (e) => {
    if (e.target !== viewer) return;
    const r = viewer.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) viewer.close();
  };
  function node(src, name, sub, date, action, cls = "") {
    const button = typeof action === "object" && action;
    const block = el(button ? "button" : action ? "a" : "div", null, "node " + cls);
    if (button) {
      block.type = "button";
      if (action.diagram && !block.classList.contains("card"))
        block.dataset.diagram = src
          .split("/")
          .pop()
          .replace(/\.png$/, "");
      block.setAttribute("aria-haspopup", "dialog");
      block.setAttribute("aria-label", [date, action.title || name, sub].filter(Boolean).join(" · "));
      block.onclick = () => enlarge({ src, date, title: name, ...action });
    } else if (action) block.href = action;
    if (src) {
      const img = new Image();
      img.alt = "";
      img.src = src;
      block.append(img);
    }
    const label = el("span");
    if (date) label.append(el("em", date));
    label.append(el("b", name));
    if (sub) label.append(el("small", sub));
    block.append(label);
    return block;
  }

  function initAtlas(mark) {
    const atlas = byId("atlas"),
      extended = byId("top");
    if (extended) {
      const nyMark = (n, size, num, up, arm) => mark(n, size, num, up, arm, "NY");
      window.show108th({ byId, el, node, mark: nyMark, division, diagram });
    }
    const all = order.flatMap(([k, , list]) => [k, ...list]);
    const groupFor = (key) => order.find(([k, , list]) => k === key || list.includes(key));
    const link = (url, label, cls) => {
      const a = section(url);
      a.textContent = label;
      if (cls) a.className = cls;
      return a;
    };
    const unitURL = (k) => "#unit-" + k;
    const directory = () => (isLines ? "#lineages" : "#division");
    const groupURL = (k) => "#" + (isLines ? "lines-" : "group-") + k;
    let isLines = true,
      view = "";
    const count = (key) =>
      extended && key === "108-inf" ? extended.querySelectorAll("[data-diagram]").length : entries[key].rows.length;
    function record(ref) {
      if (!/^https?:\/\//i.test(ref)) throw Error("Check the source URL for " + ref);
      return ref;
    }
    function picture(symbol) {
      if (symbol[0] === "@") return marker(symbol.slice(1));
      const [state, n, arm, type, no, up] = symbol.split(".");
      return mark(+n, type, no, up, arm, state);
    }
    function icon(src) {
      const img = new Image();
      img.alt = "";
      img.src = src;
      return img;
    }
    function sources(parent, pairs) {
      const block = el("div", null, "sources");
      for (const [ref, label] of pairs) {
        const a = link(record(ref), label + " ↗");
        a.target = "_blank";
        a.rel = "noopener";
        block.append(a);
      }
      parent.append(block);
    }
    function cardFor(k) {
      const e = entries[k];
      const card = node(marker(k), e.name, e.origin, "", unitURL(k), "card");
      const n = e.total ?? count(k);
      const action = !n ? "Unit history" : n === 1 ? "View organization" : n + " diagrams";
      card.querySelector("span").append(el("strong", action + " →"));
      return card;
    }
    function collection(keys) {
      const grid = el(
        "div",
        null,
        "branch-grid" + (keys.length === 4 ? " four" : keys.length < 3 ? " single" : ""),
      );
      for (const k of keys) grid.append(cardFor(k));
      return grid;
    }
    function flow(stages, key, detail = false) {
      const box = el("div", null, "flow summary" + (stages.length > 3 ? " compact" : ""));
      box.style.setProperty("--cols", stages.length);
      stages.forEach((s) => {
        const e = entries[key];
        const action = detail
          ? {
              title: s.title,
              info: s.sub,
              ref: record(s.ref || e.links[0][0]),
              diagram: !markers[key] && s.symbol[0] === "@",
            }
          : unitURL(key);
        const card = node(picture(s.symbol), s.title, s.sub, s.year, action, "card");
        if (s.context) card.classList.add("context");
        if (s.symbol === "@" + key) card.classList.add("federal");
        box.append(card);
      });
      return box;
    }
    function menu(key) {
      const box = el("div", null, "unit-menu");
      const label = el("label", "Go to unit");
      label.htmlFor = "pick";
      const pick = el("select");
      pick.id = "pick";
      pick.append(new Option(name + " overview", directory()));
      for (const [g, title, list] of order) {
        const group = el("optgroup");
        group.label = title;
        for (const k of [g, ...list])
          group.append(
            new Option(
              entries[k].name + (!division.board && k === g && g !== "trains" && g !== "troop-title" ? " HQ" : ""),
              unitURL(k),
              false,
              k === key,
            ),
          );
        pick.append(group);
      }
      pick.onchange = () => (location.hash = pick.value);
      box.append(label, pick);
      return box;
    }

    function breadcrumb(key) {
      const crumb = el("div", null, "crumb");
      const links = el("span");
      if (key) links.append(link(groupURL(groupFor(key)[0]), "← " + name + "  /  " + groupFor(key)[1]));
      else links.append(link(division.country || "../united-states.html#army-transformation", "United States"));
      links.append(link(home, catalog));
      const boardId = entries[key]?.anchor ?? (key.endsWith("ord-shop") ? "card-" + key :
        ({ hq: "companies", "troop-title": "troops" }[key] || key));
      crumb.append(links, link(boardUrl + (boardId ? "#" + boardId : ""), year + " order of battle →"));
      return crumb;
    }
    function start(key) {
      const e = entries[key];
      const title = e ? e.name : name;
      const main = el("article");
      atlas.replaceChildren(breadcrumb(key), main);
      const head = el("header", null, "pagehead"),
        heading = el("div");
      const eyebrow = e ? name + "   /   " + groupFor(key)[1] : division.subtitle;
      heading.append(el("div", eyebrow, "eyebrow"), el("h1", title));
      if (!e) {
        const total = all.reduce((sum, k) => sum + count(k), 0);
        heading.append(
          el(
            "p",
            order.length +
              " commands and groups   ·   " +
              (all.length - order.length) +
              " units   ·   " +
              total +
              " organization diagrams",
            "unit-subtitle",
          ),
        );
      }
      head.append(heading, icon(e ? marker(key) : patch));
      main.append(head);
      return main;
    }
    function index() {
      const main = start("");
      const toggle = el("div", null, "toggle");
      const controls = el("div", null, "wrap controls");
      for (const [label, url, active] of [
        ["Division organization", "#division", !isLines],
        ["Unit lineages", "#lineages", isLines],
      ]) {
        const a = link(url, label);
        if (active) a.setAttribute("aria-current", "page");
        toggle.append(a);
      }
      controls.append(toggle, menu(""));
      main.append(controls);
      if (!isLines && !division.board) {
        const hq = entries.hq.stages;
        const wartime = hq.find((s) => s.symbol === "@hq");
        main.append(flow(wartime === hq.at(-1) ? [hq[0], wartime] : [hq[0], wartime, hq.at(-1)], "hq"));
      }
      const intro = division.guide || (isLines
        ? "Read each line from its earliest documented branch to its last recorded designation or successor. Select any card to open that unit’s history and company diagrams."
        : "Select a unit to trace its origins, follow changes in company letters and open the 1918 diagrams.");
      main.append(el("p", intro, "note intro"));
      if (division.stationTable) main.append(division.stationTable());
      const nav = el("nav");
      nav.setAttribute("aria-label", "Division sections");
      order.forEach(([k], i) => nav.append(link(groupURL(k), division.nav[i])));
      nav.append(link(isLines ? "#lines-notes" : "#group-notes", "Sources"));
      main.append(nav);
      for (const [k, title, list] of order) {
        const box = el("section", null, "index-group");
        box.id = groupURL(k).slice(1);
        const h = el("h2", null, "group-head"),
          a = section(unitURL(k));
        a.append(
          icon(marker(k)),
          el("span", title),
          el("small", (division.board ? "Open record" : k === "troop-title" || k === "trains" ? "Group history" : "Headquarters history") + " →"),
        );
        h.append(a);
        box.append(h);
        if (isLines) {
          for (const unit of [k, ...list]) box.append(flow(entries[unit].stages, unit));
        } else box.append(collection(k === "hq" || division.board ? [k, ...list] : list));
        main.append(box);
      }
      const notes = el("section", null, "section");
      notes.id = (isLines ? "lines" : "group") + "-notes";
      notes.append(el("h2", "How to read the records"), ...division.notes.map((note) => el("p", note)));
      sources(notes, division.base);
      notes.append(link(directory(), "Back to top ↑"));
      main.append(notes);
    }
    function companyGroup(box, e, group, rows, child) {
      const heading = el("h3", null, "group-title");
      const n = Number(group[0]),
        key = child || n + "-" + e.key;
      if ((child || group.includes("Battalion")) && markers[key]) {
        const b = el("button");
        b.type = "button";
        b.setAttribute("aria-label", "Enlarge " + group + " marker");
        b.setAttribute("aria-haspopup", "dialog");
        b.append(icon(markers[key]));
        b.onclick = () =>
          enlarge({
            title: group + " · " + e.name,
            date: year,
            src: markers[key],
            info: rows.map((r) => r.label).join("  ·  "),
            ref: record((entries[child] || e).links[0][0]),
          });
        heading.append(b);
      }
      heading.append(el("span", group || "Company records"));
      if (child) heading.append(link(unitURL(child), "Unit history →"));
      box.append(heading);

      const columns = 1 + Math.max(...rows.map((r) => r.stages.length));
      const grid = el("div", null, columns === 1 ? "allcards" : "");
      for (const row of rows) {
        const { id, history, station, label, stages, ref } = row;
        const details = {
          title: label + " · " + (entries[child] || e).name,
          info: (history ? history + " " : "") + row.info,
          ref: record(ref),
          diagram: true,
        };
        const button = node(diagram(id), label, station, year, details);
        if (columns === 1) {
          grid.append(button);
          continue;
        }
        const line = el("div", null, "record");
        for (const stage of stages) {
          line.append(
            node(picture(stage.symbol), stage.title, stage.sub, stage.year, {
              title: stage.title + " · " + stage.sub,
              info: history || e.body[0][1],
              ref: record(stage.ref),
            }),
          );
        }
        line.append(button);
        if (row.comparison) line.classList.add("comparison");
        if (row.breakAtEnd && line.children.length === 3) line.classList.add("later");
        if (line.children.length === 4) line.classList.add("four-stops");
        const full = division.number !== 27 && columns === 3;
        if (full && line.children.length === 2) line.classList.add("short");
        if (line.children.length === 1) button.style.gridColumn = "1/-1";
        line.style.setProperty("--cols", full ? 3 : line.children.length);
        grid.append(line);
      }
      box.append(grid);
    }
    function footer(key) {
      const i = all.indexOf(key),
        foot = el("div", null, "pagefoot");
      if (i > 0) foot.append(link(unitURL(all[i - 1]), "← " + entries[all[i - 1]].name));
      foot.append(link(groupURL(groupFor(key)[0]), name + " ↑"));
      if (i + 1 < all.length) foot.append(link(unitURL(all[i + 1]), entries[all[i + 1]].name + " →"));
      return foot;
    }
    function detail(key) {
      const e = entries[key],
        main = start(key);
      const total = e.total ?? e.rows.length;
      main.append(flow(e.stages, key, true));
      const bar = el("div", null, "wrap");
      const nav = el("nav");
      nav.setAttribute("aria-label", "Record sections");
      nav.append(
        link("#unit-" + key + "-records", total ? "Organization diagrams ↓" : (e.collectionTitle || "Subordinate units") + " ↓"),
        link("#unit-" + key + "-sources", "Sources ↓"),
      );
      if (e.parent) nav.prepend(link(unitURL(e.parent), "← " + entries[e.parent].name));
      if (e.previous) nav.append(link(...e.previous));
      bar.append(nav, menu(key));
      main.append(bar);
      const line = el("div", null, "unit-timeline");
      for (const [label, note] of e.body) {
        const p = el("p");
        p.append(el("b", label), note);
        line.append(p);
      }
      main.append(line);
      if (e.peacetime) {
        const earlier = el("section", null, "section");
        earlier.append(el("h2", e.peacetime.title), el("p",
          "These changes took place within the peacetime regiment. The wartime organization appears below.", "note"));
        for (const stops of e.peacetime.lines) earlier.append(flow(stops, key, true));
        main.append(earlier);
      }
      if (e.branch) {
        const branch = el("section", null, "section");
        branch.append(
          el("h2", e.branch.title),
          el("p", e.branch.note),
          flow(e.branch.stages, key, true),
          el("p", e.branch.extra, "note"),
        );
        main.append(branch);
      }
      const records = el("section", null, "section");
      records.id = "unit-" + key + "-records";
      if (!total) {
        records.append(
          el("h2", e.collectionTitle || (key === "hq" ? "Division organization" : "Subordinate units")),
          collection(e.collection || (e.children?.length ? e.children : key === "hq" ? [...groupFor(key)[2], ...order.slice(1).map((r) => r[0])] : groupFor(key)[2].filter(k => k !== key))),
        );
      } else {
        const title = e.recordTitle || (
          total === 1
            ? "Wartime organization"
            : key.endsWith("-fa")
              ? "Batteries and regimental companies"
              : key.endsWith("-san")
                ? "Ambulance companies and field hospitals"
                : "Company records");
        const heading = el("div", null, "wrap");
        heading.append(el("h2", title), el("small", "Select a " + year + " card to open its diagram"));
        records.append(heading);
        if (e.caption) records.append(el("p", e.caption, "note"));
        for (const group of new Set(e.rows.map((r) => r.group)))
          companyGroup(
            records,
            e,
            group,
            e.rows.filter((r) => r.group === group),
          );
        for (const child of e.children || []) {
          const part = entries[child];
          if (part.rows.length) companyGroup(records, e, part.shortName || part.name, part.rows, child);
        }
      }
      main.append(records);
      const notes = el("section", null, "section");
      notes.id = "unit-" + key + "-sources";
      if (e.related?.length) {
        const more = el("section", null, "section");
        more.append(el("h2", "Related units"), collection(e.related));
        main.append(more);
      }
      notes.append(el("h2", "Sources and records"));
      sources(notes, e.links);
      main.append(notes, footer(key));
    }
    history.scrollRestoration = "manual";
    function route() {
      if (viewer.open) viewer.close();
      const hash = location.hash.slice(1);
      let key = hash.startsWith("unit-") ? hash.slice(5).replace(/-(records|sources)$/, "") : "";
      if (!Object.hasOwn(entries, key)) key = "";

      if (extended && !key && hash && extended.contains(byId(hash))) key = "108-inf";
      if (!key) isLines = !hash || hash === "lineages" || hash.startsWith("lines-");
      const current = key || directory();
      if (current !== view) {
        const special = extended && key === "108-inf";
        if (extended) extended.hidden = !special;
        atlas.hidden = special;
        if (special) {
          atlas.replaceChildren();
          extended.querySelector(".crumb").replaceWith(breadcrumb(key));
          extended.querySelector(".pagefoot")?.remove();
          extended.querySelector("article").append(footer(key));
        } else if (key) detail(key);
        else index();
        view = current;
        document.title = (key ? entries[key].name + " · " : "") + name + " · " + catalog;
      }
      const focus = byId(hash);
      if (focus && focus !== atlas && focus !== extended && !focus.closest("[hidden]")) focus.scrollIntoView();
      else window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", route);
    route();
  }
  try {
    initAtlas(await window.makeLineageMarkers(division));
  } catch (error) {
    console.error(error);
    const back = section(home);
    back.textContent = "Return to " + catalog;
    byId("atlas").replaceChildren(el("p", "The unit records could not load."), back);
  }
})();
