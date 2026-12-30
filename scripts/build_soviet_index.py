"""Compile local Soviet Ground Forces data for file:// and web use.

Run fetch_soviet_index.py first. Requires lxml. Save structured historical
facts and source links only. The cached HTML is not part of the site.
"""
import argparse
import collections
import json
import re
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

from lxml import html

from fetch_soviet_index import DEFAULT_CACHE, DIRECTORY, read_manifest

FIRST, LAST = 1945, 1991
DATE = r"(?:(?:\d{1,2}|[?x]{1,2})\.){1,2}(?:\d{4}|\d{2})\b|(?:19|20)\d{2}\b"
SPAN = re.compile(rf"(?:,\s*|\s+\()({DATE})\s*[-–—]\s*({DATE}|today|present|\?+|$)", re.I)
ACTION = re.compile(r"^(?:In |On )?(?P<date>" + DATE + r")\s+(?P<what>.*)", re.I)


def year(date):
    if not date:
        return 0
    y = int(date.split(".")[-1])
    return y if y >= 100 else y + (1900 if y >= 15 else 2000)


def slug(url):
    path = unquote(urlsplit(url).path).lower().replace("/new/army/", "").replace("/new/", "")
    return re.sub(r"[^a-z0-9]+", "-", path.rsplit(".", 1)[0]).strip("-")


def text(node):
    return " ".join(node.text_content().split()).replace("–", "-").strip()


def rows(lst):
    for li in lst.xpath("./li"):
        if li.xpath("./ul"):
            val = " ".join(" ".join(li.xpath("./text()|./*[not(self::ul)]//text()")).split())
        else:
            val = text(li)
        val = val.split(" [")[0].strip("• \t")
        if val:
            yield li, val


def href(base, node):
    for link in node.xpath(".//a[not(ancestor::ul[2])]/@href" if node.xpath("./ul") else ".//a/@href"):
        path = urlsplit(urljoin(base, link.strip().replace("\\", "/"))).path
        if path.startswith("/new/") and path.lower().endswith((".htm", ".html")):
            return "https://www.ww2.dk" + path
    return ""


def posting(val, key):
    # Preserve the actual month or day. The UI shows changes within the year.
    val = re.sub(r"\s*\[.*", "", val).replace("(?)", "").replace("mid-", "").strip()
    val = val.replace("33rd Army Corps 12.81", "33rd Army Corps, 12.81")
    match = SPAN.search(val)
    if not match:
        return
    start, end = match.groups()
    a = year(start)
    b = year(end) if end and end[0].isdigit() else 0
    if a > LAST or (b and (b < FIRST or b < a)):
        return
    name = val[:match.start()].strip(", ")
    if name:
        return [a, b, name, key, start, end if b else ""]


def trim(row):
    while row and not row[-1]:
        row.pop()
    return row


def unit(val, key):
    # Distinguish a qualifier on a unit name from its recorded garrison.
    val = val.strip(" .")
    val = re.split(r"(?<=\)) - | - (?:military unit|later )| from (?:parts of |the \d)", val, flags=re.I)[0]
    val = re.sub(r"^(\d+(?:st|nd|rd|th))(?=[A-Z])", r"\1 ", val)
    if val.count("(") == val.count(")") + 1:
        val += ")"
    place = ""
    for match in re.finditer(r"\s+\(((?:[^()]|\([^)]*\))+)\)", val):
        if re.match(r"mobilis|mobiliz|cadre|training|reserve|reduced|HQ|heavy|light|Guards|^(I+|IV|V)$", match[1], re.I):
            continue
        place = match[1].split(" - ")[0].strip()
        val = val[:match.start()].strip()
        break
    if not place and (m := re.match(r"(.*? Regiment) in (.+)", val)):
        val, place = m.groups()
    val = re.split(r" - (?:\d|in |from |to |until |disbanded)", val, flags=re.I)[0]
    return trim([val.strip(" *"), place, key])


def equipment(val):
    parts = re.split(r"\s*:\s*|\s+-\s+", val, maxsplit=1)
    if len(parts) > 1 and re.search(
        r"Regiment|Battalion|Brigade|Company|Battery|Squadron|Division|HQ|platoon|detachment|base|brigade", parts[0], re.I
    ):
        return [parts[0], parts[1]]
    return ["", val]


def redesignation(value):
    value = re.split(r"[,.:;*]|\s+(?:at |from |by |with |under |to |and was |- |\()", value, maxsplit=1)[0]
    value = re.sub(r"^(?:the |as )+", "", value, flags=re.I).strip()
    value = value.replace("Combined Army Army", "Combined Arms Army")
    value = re.sub(r" imeni [A-Z]$", "", value)
    if "order of" in value:
        m = re.match(r"^(\d+\w{2} (?:Guards )?).*?(Motorised Rifle Division|Tank Division)", value)
        if not m:
            return None
        value = "".join(m.groups())
    if 4 <= len(value) <= 100 and re.match(r"(?:\d+[a-z]* |[A-Z])", value):
        return value


def roster_row(url, refs, li, val):
    ref = href(url, li)
    row = unit(val, refs.get(slug(ref), ref))
    nested = [roster_row(url, refs, node, v) for sub in li.xpath("./ul") for node, v in rows(sub)]
    if nested:
        row.extend([""] * (3 - len(row)))
        row.append(nested)
    return row


def roster_label(file, heading, node):
    """Some units introduce a new organization with a change of title."""
    if heading.lower().startswith(("organisation", "organization", "structure", "composition")):
        return heading
    if file.stem in ("10gvtd", "2gvtd") and heading.startswith("In 1960 the 00 independent"):
        return "Organisation 1960:"
    if file.stem not in (
        "1ur", "11odshbr", "10gvoa", "1gvoa(1)", "35oa", "23sk", "26sk", "27gvak",
        "27sk", "31ak", "40ak", "6ak", "9sk", "120gvmsd", "18pulad", "64gvmsd",
        "159rbr", "162rbr", "28rbr", "5gvtd"
    ):
        return ""
    if not heading.endswith(":") or not re.search("re-?organi|now with|renamed|[Bb]rigades|activated|added|expanded|upgraded|Activated", heading):
        return ""
    if re.search(r"\b(?:disbanded|renamed|transferred|was|were|replaced|joined|became)\b", text(node)):
        return ""
    stamps = re.findall(DATE, heading)
    return "Organisation " + stamps[-1] if stamps else ""


def change_of_unit(action):
    # Record only explicit named changes, not inferred changes to older lists.
    m = re.match(
        r"(?:the )?(\d+\w* [^,;:]{2,92}?) was (activated|disbanded|renamed|replaced by|transferred to)\b(.*)",
        action, re.I)
    if not m:
        return
    name, verb, target = m.groups()
    target = re.split(r"[,.;:]| and | while | in | from | with ", target.strip())[0]
    if verb in ("activated", "disbanded"):
        target = ""
    else:
        target = re.sub(r"^(?:the )?(?:new )?", "", target)
        if not target or target.endswith(" Guard") or len(target) > 90 or target.count("(") != target.count(")"):
            return
    if name.count("(") == name.count(")"):
        return [name, verb, target]


def read_page(file, url, refs):
    tree = html.fromstring(file.read_bytes().decode("cp1252", "replace"))
    hq, parents, rosters, inventories = [], [], [], []
    active, ends, changes, aliases, actions = [], [], [], [], []
    storage = False
    heading = ""
    for node in tree.xpath("//p[not(ancestor::li)]|//ul[not(ancestor::ul)]|//ol[not(ancestor::ol)]"):
        if node.tag == "p":
            raw = text(node)
            if not raw:
                continue
            heading = raw
            if m := re.match(rf"^(?:Re-?)?(?:activated|formed|established|created|raised|organised|founded) (?:in |on )?({DATE})", raw, re.I):
                active.append(year(m[1]))
                initial = re.search(r" as (?:the )?([^,.]+)", raw)
                if initial and (name := redesignation(initial[1])):
                    aliases.append([year(m[1]), name])
            if m := re.match(rf"^(?:Disbanded|Dissolved|Deactivated) (?:in |on )?({DATE})", raw, re.I):
                ends.append(year(m[1]))
            if m := ACTION.match(raw):
                y, what = year(m["date"]), m["what"]
                if y > LAST:
                    continue
                if re.match(r"^(?:was )?(?:disbanded|deactivated|dissolved|taken over by|absorbed by)", what, re.I):
                    ends.append(y)
                if re.match(r"^(?:was )?(?:re-?activated|formed|established)", what, re.I):
                    active.append(y)
                if re.match(r"^(?:was )?(?:renamed|re-?designated|converted |re-?organised|became|reduced|again enlarged|the division inherited)", what, re.I):
                    new = re.search(r"(?:renamed|re-?designated|became) (.+)", what, re.I)
                    if new and (name := redesignation(new[1])):
                        aliases.append([y, name])
                if FIRST <= y and re.search(r"activat|disband|renamed|transferred|organis|formed|converted|replaced|reduced|moved|withdraw", what, re.I):
                    changes.append(y)
                    if change := change_of_unit(what):
                        actions.append([y, m["date"], *change])
            continue
        label = heading.lower()
        if label.startswith(("headquarter", "hq:", "subordination", "subordinated", "storage area", "bases:", "main base:")):
            storage |= label.startswith("storage")
            target = parents if label.startswith("sub") else hq
            for li, val in rows(node):
                key = refs.get(slug(href(url, li)), "") if target is parents else ""
                if x := posting(val, key):
                    target.append(x)
        elif name := roster_label(file, heading, node):
            dm = re.search(DATE, name.split("(")[0])
            stamp = dm[0] if dm else ""
            if stamp and not FIRST <= year(stamp) <= LAST:
                continue
            items = []
            for li, val in rows(node):
                row = roster_row(url, refs, li, val)
                if row and row[0]:
                    items.append(row)
            if items:
                span = re.search(r"19\d\d\s*-\s*(\d{4})", name)
                through = int(span[1]) if span else 1979 if "1970's" in name else 0
                rosters.append(trim([year(stamp), stamp, items, through]))
        elif label.startswith(("equipment", "armament", "inventory")):
            dm = re.search(DATE, heading)
            stamp = dm[0] if dm else ""
            reports = collections.defaultdict(list)
            for li, val in rows(node):
                date = stamp
                end = 0
                if m := re.match(rf"^({DATE})(?:\s+\(INF[^)]*\))?\s*[:\-]\s*(.*)", val):
                    date, val = m.groups()
                if "(after 1992)" in val:
                    continue
                if not date and (m := SPAN.search(val.replace("(?)", ""))):
                    if year(m[1]) > LAST or (m[2][0:1].isdigit() and year(m[2]) < FIRST):
                        continue
                    if "(?)" not in val:
                        date = m[1]
                        end = year(m[2]) if m[2][0:1].isdigit() else LAST
                if not date or FIRST <= year(date) <= LAST:
                    reports[date, end].append(equipment(val))
            for (date, end), items in reports.items():
                inventories.append(trim([year(date), date, items, end]))
    if file.stem == "845ordn":
        # The posting starts in an unspecified year of the 1970s.
        parents.append([1970, 1989, "Turkestan Military District", "gkv-turkvo", "1970s", "1989"])
        hq.append([1970, 1989, "Kattakurgan, Samarkand Oblast", "", "1970s", "1989"])
    aliases.sort(key=lambda v: v[0])
    result = {"hq": hq, "parents": parents, "org": rosters, "kit": inventories, "storage": storage,
              "actions": actions,
              "names": [v for v in aliases if v[0] <= LAST], "events": sorted(set(changes))}
    # HQ and command records often cover several successive names or activations.
    evidence = [r[0] for r in rosters + inventories if r[0]] + [r[0] for r in hq + parents]
    starts = [a for a in active if a <= LAST] + evidence
    result["from"] = max(FIRST, min(starts)) if starts else 0
    title = text(tree.xpath("//title")[0])
    if title and aliases and aliases[0][0] > result["from"]:
        result["initial"] = title
    if ends and max(ends) <= LAST and max(ends) >= max(starts or [FIRST]):
        result["to"] = max(ends)
    elif (hq or parents) and all(0 < r[1] <= LAST for r in hq + parents):
        result["to"] = max([r[1] for r in hq + parents] + evidence)
    else:
        result["to"] = LAST
    return {k: v for k, v in result.items() if v or k == "from"}


def cross_reference(records):
    """Resolve unlinked unit labels only if a single dated history fits."""
    lookup = collections.defaultdict(set)

    def normal(name):
        name = re.sub(r"\s*\([^()]*\)$", "", name)
        return name.lower().replace("motorized", "motorised").replace("mechanized", "mechanised")

    for key, r in records.items():
        for _, name in r["labels"] + r.get("names", []):
            lookup[normal(name)].add(key)
    lookup["gk sv"].add("gksv")

    def match(name, begin, end, key):
        candidates = {k for k in lookup[normal(name)] if k != key and
                      records[k]["from"] <= (end or LAST) and records[k]["to"] >= begin}
        return next(iter(candidates)) if len(candidates) == 1 else ""

    for key, r in records.items():
        if r["labels"][0][0] == 17:
            # The directory identifies schools more precisely than the short
            # activation names and long strings of honorifics in their records.
            r["initial"] = r["labels"][0][1]
        for p in r.get("parents", []):
            if not p[3] or records[p[3]]["to"] < p[0] or records[p[3]]["from"] > (p[1] or LAST):
                p[3] = match(p[2], p[0], p[1], key)
        for y, _, rows, *rest in r.get("org", []):
            for row in rows:
                if len(row) < 3 and y and not re.match(r"^0+\b", row[0]):
                    target = match(row[0], y, y, key)
                    if target:
                        row.extend([""] * (2 - len(row)))
                        row.append(target)


def build(cache, output):
    categories = json.loads(DIRECTORY.read_text(encoding="utf8"))
    refs = {slug(url): slug(url) for url in read_manifest()}
    by_url = collections.defaultdict(list)
    for i, category in enumerate(categories):
        for entry in category["units"] or [category]:
            by_url[entry["url"]].append([i, entry["name"]])
    assert len(by_url) == len(refs), "Two source URLs map to the same key"
    records = {}
    missing = []
    for url, path in read_manifest().items():
        source = cache / path
        if not source.is_file():
            missing.append(url)
            continue
        records[slug(url)] = {"url": url, "labels": by_url[url], **read_page(source, url, refs)}
    if missing and output.parent.resolve() == DIRECTORY.parent.resolve():
        raise ValueError(f"Run fetch_soviet_index.py first. {len(missing)} pages still missing.")
    cross_reference(records)
    data = {"groups": [[c["name"], c["url"]] for c in categories], "records": records}
    # Each formation has a stable key and its own line in the generated script.
    encoded = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace('":{"url"', '":\n{"url"')
    output.write_text("// Generated by scripts/build_soviet_index.py\nwindow.SU=" + encoded + ";\n", encoding="utf8")
    print(f"{len(records)} histories, {sum(len(r['labels']) for r in records.values())} directory entries")
    for field in ["org", "kit", "hq", "parents", "names"]:
        print(field, sum(len(r.get(field, [])) for r in records.values()), "in",
              sum(field in r for r in records.values()), "histories")
    print("No opening date:", [key for key, r in records.items() if not r["from"]][:15])


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--cache", type=Path, default=DEFAULT_CACHE)
    cli.add_argument("--output", type=Path, default=DIRECTORY.with_name("data.js"))
    opts = cli.parse_args()
    build(opts.cache, opts.output)

