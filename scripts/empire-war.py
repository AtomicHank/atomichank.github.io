"""Regenerate empire-war.js with Python 3 and lxml.

Run with a local copy of pg55620-images.html, the AEF divisional histories.
    python scripts/empire-war.py /path/to/pg55620-images.html
The 1914 file covers mobilization. This file adds later formations only.
All strength templates and rank symbols are applied by the page renderer.
"""

import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

from lxml import html

AEF = "https://www.gutenberg.org/cache/epub/55620/pg55620-images.html"
GERMAN = (
    "https://denstorekrig1914-1918.dk/wp-content/uploads/2021/05/"
    "Ruhmeshalle_unsere_alten_Armee_5_Aufl_Bd-1_s_342-497s.pdf"
)
source = html.parse(sys.argv[1], html.HTMLParser(encoding="UTF-8"))
dest = Path(__file__).resolve().parents[1] / "milhist/unit_indexes/germany/empire-war.js"


def text(node):
    return " ".join(node.text_content().split()).rstrip(".")


def columns(name, rows):
    # Each annual column has two slots. Some cells span both of them.
    years = [1915 if "–15" in text(e) else int(text(e)[:4]) for e in rows[0][1:]]
    # The last column headed 1919 describes wartime service, ending in 1918.
    if name == "Jaeger Division":
        years = [1917, 0, 1918]
    section = "Cavalry" if "Cavalry" in name else "Infantry"
    for row in rows[2:]:
        if text(row[0]):
            section = text(row[0]).lstrip("_").split(" ")[0]
        cells = []
        for cell in row:
            val = "|".join(" ".join(x.split()).strip(". ") for x in cell.itertext() if x.strip())
            cells.extend([""] * (int(cell.get("colspan", 1)) - 1) + [val])
        if len(cells) > 1:
            assert len(cells) == 1 + 2 * len(years), (name, cells)
            for i, year in enumerate(years):
                brigade, unit = cells[2 * i + 1 : 2 * i + 3]
                if year and (brigade or unit):
                    yield year, section, brigade, unit


def ordinal(n):
    return str(int(n)) + (
        "th" if 11 <= int(n) % 100 <= 13 else {1: "st", 2: "nd", 3: "rd"}.get(int(n) % 10, "th")
    )


def numbered(title):
    return re.sub(r"^(\d+)(?:st|d|th|rd|nd)?\.? *", lambda m: ordinal(m[1]) + " ", title).strip()


def identity(name):
    raw = re.sub(r"\.\[2\]|\s*\(.*", "", name)
    raw = numbered(" ".join(raw.split())).replace("Naval", "Marine").replace("Jaeger", "Jäger")
    n = re.match(r"^\d+", raw)
    num = n[0] if n else ""
    label = raw.split(" ", 1)[1] if num else raw
    kind, suffix = {
        "Alpine Corps": ("other", "alpen"),
        "Jäger Division": ("other", "jaeger"),
        "Guard Division": ("guard", "gd"),
        "Guard Reserve Division": ("reserve", "gres"),
        "Guard Ersatz Division": ("ersatz", "gers"),
        "Guard Cavalry Division": ("cavalry", "gcd"),
        "Bavarian Cavalry Division": ("cavalry", "bcd"),
        "Bavarian Division": ("bavarian", "bav"),
        "Bavarian Reserve Division": ("reserve", "bres"),
        "Bavarian Ersatz Division": ("ersatz", "bers"),
        "Bavarian Landwehr Division": ("landwehr", "blw"),
        "Division": ("active", "id"),
        "Reserve Division": ("reserve", "res"),
        "Ersatz Division": ("ersatz", "ers"),
        "Landwehr Division": ("landwehr", "lw"),
        "Marine Division": ("marine", "mar"),
        "Cavalry Division": ("cavalry", "cd"),
    }[label]
    if num in ("30", "39") and suffix == "bres":
        raw, suffix = ordinal(num) + " Reserve Division", "res"
    if label in ("Division", "Bavarian Division"):
        raw = raw.replace("Division", "Infantry Division")
    if num == "3" and suffix == "gd":
        raw = "3rd Guard Division"
    return (
        num + suffix,
        raw,
        kind,
        num or {"alpen": "AK", "jaeger": "J", "gers": "GE", "bers": "BE", "gcd": "G", "bcd": "B"}[suffix],
    )


histories = {}
records = defaultdict(lambda: defaultdict(list))
for heading in source.xpath("//h2")[3:-2]:
    name = text(heading)
    page = int(heading.xpath('preceding::span[starts-with(@id,"Page_")][1]')[0].get("id")[5:])
    rows = heading.xpath("following::table[1]")[0].xpath(".//tr")
    key, title, kind, short = identity(name)
    assert key not in histories
    histories[key] = (title, kind, short, page)
    for year, section, brigade, unit in columns(name, rows):
        records[key, year][section].append((brigade, unit))
assert len(histories) == 251

# Additional years recorded in the individual histories or Ruhmeshalle.
for key in ["18lw", "2mar", "39res"] + [f"{i}res" for i in range(75, 83)]:
    records[key, 1914]["Infantry"] = records[key, 1915]["Infantry"]
for key, year in [("5ers", 1915), ("92id", 1916), ("302id", 1916), ("29lw", 1917)]:
    records[key, year]["Infantry"] = []
for key, title, short, years in [
    ("303id", "Division Command 303", "303", [1917, 1918]),
    ("ostsee", "Baltic Sea Division", "Ost", [1918]),
    ("marine", "Marine Division", "M", [1914]),
]:
    histories[key] = (title, "marine" if key == "marine" else "other", short, None)
    for year in years:
        records[key, year]["Infantry"] = []


def clean(s):
    s = re.sub(r"\(\?\)|\(z\)|\(\.\)", "", s)
    return re.sub(r"\s+", " ", s.strip(" .:"))


def expand(s):
    replacements = {
        "Res": "Reserve",
        "Ldw": "Landwehr",
        "Gd": "Guard",
        "Bav": "Bavarian",
        "Ers": "Ersatz",
        "Jag": "Jäger",
        "Nav": "Marine",
        "Mar": "Marine",
        "Landst": "Landsturm",
        "Ldst": "Landsturm",
        "Cav": "Cavalry",
        "Inf": "Infantry",
        "Pion": "Pioneer",
        "Matr": "Naval",
        "Mat": "Naval",
        "Gren": "Grenadier",
        "Fus": "Fusilier",
        "Drag": "Dragoon",
        "Hus": "Hussar",
        "Cuir": "Cuirassier",
        "Regt": "Regiment",
        "Rgt": "Regiment",
        "Ft": "Foot",
        "Btn": "Battalion",
        "Sqn": "Squadron",
        "Tel": "Telephone",
        "Detch": "Detachment",
        "Btry": "Battery",
        "Abt": "Battalion",
        "Co": "Company",
        "Art": "Artillery",
        "Bde": "Brigade",
        "Brig": "Brigade",
        "Vet": "Veterinary",
        "Bn": "Battalion",
        "Schutzen": "Schützen",
        "Ulan": "Uhlan",
        "Jager": "Jäger",
        "Pions": "Pioneers",
        "Huss": "Hussar",
        "Uhl": "Uhlan",
        "Sq": "Squadron",
        "sq": "Squadron",
        "Chev": "Chevauleger",
        "Div": "Divisional",
        "Wurtt": "Württemberg",
        "Horse": "Horse",
        "Schutz": "Schützen",
        "Hussars": "Hussar",
    }
    s = (
        clean(s)
        .replace("4 06th", "406th")
        .replace("Wedel.", "Wedel")
        .replace("B. Div.", "Bav. Div.")
        .replace("(Wurtt.)", "Württemberg")
    )
    s = re.sub(r"^\((\d+)\) ", r"\1 ", s)
    s = s.replace("Jag. z. Pf", "Mounted Jäger").replace("Uhlan.", "Uhlan")
    s = re.sub(r"(\d+)(?:st|th|d|rd|nd)\b", r"\1", s)
    return " ".join(replacements.get(w.rstrip("."), w) for w in s.split())


def unit(title, kind="inf", level="", **args):
    if kind == "inf" and not level and not args:
        return title
    rec = dict(title=title, kind=kind, **args)
    if level:
        rec["level"] = level
    return rec


def brigade(s):
    s = clean(s)
    if s.startswith(("Doussin", "Rudiger", "Hoffmann", "Reisswitz")):
        return ordinal(re.search(r"\d+", s)[0]) + " Garrison Brigade"
    if s.startswith(("Grossman", "Windhetm", "Jonas", "Mathy")):
        s = re.search(r"\d+", s)[0]
    s = s.replace("(Mixed)", "Mixed").strip("()")
    if not s:
        return "Divisional infantry"
    name = numbered(expand(s))
    if name.endswith(("Jäger", "Landwehr", "Ersatz", "Landsturm", "Cavalry", "Marine")):
        return name + " Brigade"
    if name in ("Von Frech", "Normann", "Griepenkeri", "Rosenberg"):
        return "Brigade " + name
    return name + " Infantry Brigade"


def infantry(key, year, entries):
    # Distinct successive groupings within an annual table are not additive.
    latest = {
        ("205id", 1918): ("403", ["405", "407", "439", "329"]),
        ("44lw", 1918): ("44 Ldw", ["81 Ldw", "93 Ldw", "382 Ldw"]),
        ("15id", 1916): ("80", ["69", "160", "389"]),
        ("16res", 1916): ("31 Res", ["190", "29 Res", "390"]),
        ("215id", 1916): ("61 Res", ["71 Ldw", "2 Res. Ers", "40 Ers", "244 Res"]),
        ("217id", 1916): ("", ["9 Res", "22 Ldw", "21 Res"]),
        ("243id", 1916): ("51 Mixed Ers", ["51 Ers", "52 Ers", "365", "400"]),
        ("255id", 1917): ("31 Ldw", ["68 Ldw", "94 Ldw", "153 Ldw"]),
        ("302id", 1917): ("22", ["45", "21 Res", "10 Jag"]),
        ("301id", 1917): ("", ["70 Res", "2 Bav. Ers"]),
        ("29lw", 1917): ("29 Ldw", ["28 Ldw", "29 Ldw"]),
        ("12lw", 1918): ("", ["87 Ldw"]),
        ("3mar", 1918): ("Mar", ["1 Mar", "2 Mar", "3 Mar"]),
        ("6blw", 1914): ("", ["121 Ldw", "123 Ldw", "1 Bav. Ldw", "2 Bav. Ldw", "3 Bav. Ldw", "12 Bav. Ldw"]),
    }
    if (key, year) in latest:
        b, regs = latest[key, year]
        entries = [(b, r) for r in regs]
    out = defaultdict(list)
    current = "Divisional infantry"
    for b, raw in entries:
        if "Sqn" in b or "(In November" in raw or raw.startswith("(37 Res"):
            continue
        if raw in ("Jag. Btn", "Jag Btn"):
            if b:
                raw, b = b + " Jag. Btn", ""
            elif key == "36res":
                out[current].pop()
                raw = "2 Res. Jag. Btn"
        if b and b not in ("Ldw", "(Mixed)", "(mixed)"):
            current = brigade(b)
        for value in raw.split("|"):
            u = clean(value)
            if u in ("", "Body Gren", "(1, 2, and 4 Btns.)"):
                continue
            if u.startswith("The "):
                continue
            if "Brig. Ers. Btns" in u:
                for n in re.findall(r"\d+", u):
                    out[current].append(
                        unit(ordinal(n) + " Brigade Ersatz Battalion", level="bn", bns=1, mg=0)
                    )
                continue
            if u == "433 (10 and 11 cos.)":
                for n in [10, 11]:
                    out[current].append(unit(ordinal(n) + " Company, 433rd Infantry Regiment", level="co"))
                continue
            if u in ("(354)", "(349) Ldw", "(350) Ldw", "(100 Ldw.)"):
                u = u.replace("(", "").replace(")", "").strip(".")
            if (
                "Konigsberg" in u
                or "Garrison Rgt" in u
                or key in ("86id", "87id")
                and year == 1915
                and "(" in u
            ):
                u = re.findall(r"\d+", u)[-1]
            u = {
                "102 (Ldw.)": "102 Ldw",
                "Fus. Rgt": "Gd. Fus",
                "Body Inf": "Bavarian Leib Inf",
                "4 Btn. (57 Ldw. Rgt.)": "57 Ldw. (4th Btn.)",
                "Gd. Res. Snipers Btn": "Gd. Res. Rifle Btn",
                "Cassel Landst. Btn. (XI/2)": "Kassel Landsturm Battalion XI/2",
                "Mayence Landst. Btn. (XVIII/17)": "Mainz Landsturm Battalion XVIII/17",
            }.get(u, u)
            bn = re.search(r"\((\d+)(?:d|th)? Btn\.\)", u)
            extra = re.search(r"\((\d+) Btns\.\)", u)
            label = numbered(expand(u.split("(")[0])).replace("Wurtt.", "Württemberg")
            label = (
                label.replace("Body Grenadier", "Leib Grenadier")
                .replace("Body Guard", "Leib Guard")
                .replace("Body Infantry", "Leib Infantry")
            )
            if key == "28id" and label == "109th":
                label = "109th Leib Grenadier"
            if key in ("1gd", "2gd", "3gd", "4gd", "5gd"):
                label = re.sub(" Foot( Guard)?$", " Foot Guard", label)
                if re.match(r"^[1-5](?:st|rd|nd|th) Grenadier$", label):
                    label = label.replace(" Grenadier", " Guard Grenadier")
            if "Battalion" in label:
                if "Brigade Ersatz" in label:
                    out[current].append(unit(label, level="bn", bns=1, mg=0))
                else:
                    out["Independent battalions"].append(
                        unit(label, kind="jaeger" if not "Landsturm" in label else "inf", level="bn", bns=1)
                    )
                continue
            if not label.endswith("Regiment"):
                if not label.endswith(("Grenadier", "Fusilier", "Foot Guard", "Jäger", "Infantry")):
                    label += " Infantry"
                label += " Regiment"
            if bn:
                out[current].append(unit(ordinal(bn[1]) + " Battalion, " + label, level="bn", bns=1))
            elif extra:
                out[current].append(unit(label, bns=int(extra[1])))
            elif label not in out[current]:
                out[current].append(unit(label))
    return out


def squadron(s):
    label = expand(s)
    label = label.replace("Horse Jäger", "Mounted Jäger").replace("Heavy Reiter", "Bavarian Heavy Cavalry")
    label = label.replace("Schutzen", "Schützen")
    if not label.endswith("Regiment"):
        label += " Regiment"
    return numbered(label)


def cavalry(s):
    # A single numbered squadron is a company-level unit, not a regiment.
    s = clean(s)
    if not s:
        return
    base = s.split("(")[0].strip(" .")
    name = expand(base)
    if "Corps Dist." in name:
        return unit("1st Landwehr Squadron, II Bavarian Corps", "cav", "co")
    if "C. Dist." in name or name.startswith("H. Reserve"):
        return
    match = re.fullmatch(r"(\d+) Squadron (.+)", name)
    if match and re.match(r"(?:\d+ |Body |Guard |Reserve )", match[2]):
        return unit(ordinal(match[1]) + " Squadron, " + squadron(match[2]), "cav", "co")
    if name.endswith("Squadron") or "Cavalry Detachment" in name:
        return unit(numbered(name), "cav", "co")
    if name.endswith(" Regiment") and not re.search(r"Squad|Sqn|Detachment|Staff|[,&]| and |^of ", name):
        single = re.search(r"\((\d) Sqn\.\)", s)
        if single:
            return unit(ordinal(single[1]) + " Squadron, " + squadron(name), "cav", "co")
        count = re.search(r"(\d) Sqns\.", s)
        if "Ers. Sqn." in s:
            return unit("Ersatz Squadron, " + squadron(name), "cav", "co")
        if count and int(count[1]) < 5:
            return unit(squadron(name), "cav", companies=int(count[1]))
        if "(" not in s:
            return unit(squadron(name), "cav")


def artillery(s):
    s = clean(s)
    if not s:
        return
    base = s.split("(")[0].strip(" .")
    base = re.sub(r"\bF\. A\.?|\bField Art\.?", "Field Artillery", base)
    base = re.sub(r"\bFt\. A\.?|\bFoot Art\.?", "Foot Artillery", base)
    base = re.sub(r"Abtl\.?", "Battalion", base)
    label = numbered(expand(base))
    if re.fullmatch(r"\d+(?:nd|rd|st|th) (?:Reserve |Bavarian |Guard |Landwehr )*Regiment", label):
        label = label.replace("Regiment", "Field Artillery Regiment")
    if not re.match(r"^\d", label):
        return
    kind = "heavy" if "Foot Artillery" in label else "horseArt" if "Horse Artillery" in label else "art"
    label = label.replace("Battalion 16 Foot Artillery Battalion", "Battalion 16 Foot Artillery Regiment")
    if not re.fullmatch(r"[\w ]*Artillery (?:Regiment|Battalion|Battery)", label):
        return
    match = re.fullmatch(r"(\w+ (?:Ersatz )?(?:Battalion|Battery)) (?:of )?(\d+ .*)", label)
    if match:
        if "Battery" in match[1]:
            return unit(match[1] + ", " + numbered(match[2]), kind, "co")
        count = re.search(r"([\d ,]+ and \d+) Btries", s)
        options = {"companies": len(re.findall(r"\d+", count[1]))} if count else {}
        return unit(match[1] + ", " + numbered(match[2]), kind, "bn", bns=1, **options)
    if " Battalion " in label:
        return
    if label.endswith(("Battery", "Battalion")):
        return unit(label, kind, "co" if label.endswith("Battery") else "bn", bns=1)
    if "(" in s:
        m = re.search(r"\((\d+) Btries", s)
        if m and int(m[1]) in (3, 6, 9):
            return unit(label, kind, bns=int(m[1]) // 3, companies=3)
        if re.search(r"\(1 (?:Ers\. )?Abt", s):
            return unit("One battalion, " + label, kind, "bn", bns=1)
        if "Btr" in s:
            return
    return unit(label, kind)


def specialist(s, section):
    name = expand(s)
    if not name:
        return
    if section == "Medical" and name.endswith("Ambulance Company") and "(" not in name:
        return unit(numbered(name), "medical", "co")
    if section == "Odd" and name.endswith("Cyclist Company"):
        return unit(numbered(name), "cyclist", "co")
    if section != "Engineers":
        return
    if name.endswith("T. M. Company"):
        return unit(numbered(name).replace("T. M.", "Trench Mortar"), "mortar", "co")
    if "C. Dist." in name and name.endswith("Pioneer Company"):
        district, num = re.findall(r"\d+", name)
        if name.startswith(district + " Landwehr"):
            district, num = num, district
        arm = "Landsturm" if "Landsturm" in name else "Landwehr"
        area = "Bavarian Corps District" if "Bavarian" in name else "Corps District"
        return unit(
            ordinal(num) + " " + arm + " Pioneer Company, " + ordinal(district) + " " + area, "pioneer", "co"
        )
    if name.endswith("Pioneer Company") and "(" not in name:
        return unit(numbered(name), "pioneer", "co")
    match = re.fullmatch(
        r"((?:\d+ )?(?:(?:Bavarian|Reserve|Ersatz|Landwehr|Guard|Field) )*Company) ((?:\d+ )?(?:(?:Bavarian|Guard|Reserve) )*Pioneers?)",
        name,
    )
    if match:
        return unit(
            numbered(match[1]) + ", " + numbered(match[2]).rstrip("s") + " Battalion", "pioneer", "co"
        )
    if name.endswith(("Telephone Detachment", "Wireless Detachment")) and "(" not in name:
        return unit(numbered(name), "signal", "co")


def supplementary(r, groups, cats):
    entries = defaultdict(list)
    extras = defaultdict(list)
    art = "Divisional artillery"
    eng = "Engineers and signals"
    for sec in ["Cavalry", "Artillery", "Engineers", "Medical", "Odd", "Transport", "Transports"]:
        if sec == "Cavalry" and r["kind"] == "cavalry":
            continue
        for _, val in cats[sec]:
            for u in val.split("|"):
                s = re.sub(r"^(\d+)(?:st|nd|rd|th) ", r"\1 ", clean(u))
                if not s:
                    continue
                if sec == "Artillery" and re.fullmatch(
                    r"\d+ (?:Gd\. |Bav\. |Res\. |Bav\. Res\. )?(?:Brig|Art\. Command)", s
                ):
                    art = numbered(expand(s)).replace(" Brigade", " Field Artillery Brigade")
                    continue
                if sec == "Engineers" and re.fullmatch(
                    r"\d+ (?:Bav\. |Gd\. |Res\. )?(?:Pion\.|Eng\.) Btn", s
                ):
                    eng = numbered(expand(s)).replace("Eng.", "Pioneer") + " and signals"
                    continue
                unit_data = (
                    cavalry(s)
                    if sec == "Cavalry"
                    else artillery(s)
                    if sec == "Artillery"
                    else specialist(s, sec)
                )
                if unit_data:
                    name = {
                        "Cavalry": "Divisional cavalry",
                        "Artillery": art,
                        "Engineers": eng,
                        "Medical": "Medical services",
                        "Odd": "Other divisional troops",
                    }[sec]
                    if unit_data not in entries[name]:
                        entries[name].append(unit_data)
                    continue
                # Other identified equipment, staff and support elements are
                # indexed without projecting a full organization onto them.
                if not re.search(r"\d", s):
                    continue
                numbers = re.findall(r"\d+", s.split("(")[0])
                if not numbers:
                    continue
                for word, category in [
                    ("Light Am", "Light ammunition columns"),
                    ("Light Mun", "Light ammunition columns"),
                    ("Searchlight", "Searchlight sections"),
                    ("Field Hosp", "Field hospitals"),
                    ("Vet. Hosp", "Veterinary hospitals"),
                    ("M. T. Col", "Motor transport columns"),
                    ("Signal Command", "Signal command"),
                    ("Signals Command", "Signal command"),
                    ("Pont. Eng", "Pontoon engineers"),
                    ("Pontoon Eng", "Pontoon engineers"),
                    ("Train Detch", "Train detachments"),
                ]:
                    if word in s:
                        extras[category].extend(x for x in numbers if x not in extras[category])
                        break
                else:
                    if (
                        sec in ("Artillery", "Cavalry")
                        and not any(
                            w in s
                            for w in (
                                "Art. Command",
                                "Staff",
                                "Am. Col",
                                "Brig.",
                                "Art Command",
                                "Btry. 1st",
                                "Field Artillery Brigade",
                            )
                        )
                        and s not in extras[sec + " · AEF abbreviations"]
                    ):
                        extras[sec + " · AEF abbreviations"].append(s)
    for name, units in entries.items():
        groups[name] = units
    if extras:
        r["details"] = [[category, " · ".join(values)] for category, values in extras.items()]


# Named exceptions to the English tables. The first number is a PDF page of
# Ruhmeshalle. Its dated German return avoids filling gaps in a postal-sector
# roster with units from a different date. Keep its support elements separate.
dated = {
    ("5ers", 1915): (6, "3 June", "37 Ldw:73 Ldw,74 Ldw|2 Res. Ers:3 Res. Ers,4 Res. Ers", ""),
    ("92id", 1916): (18, "1 October", "28 Ldw:432,39 Ldw,133 Ldw", "2"),
    ("3id", 1918): (5, "10 January", "6:425,428,4 Ldw", "87"),
    ("4lw", 1918): (6, "5 February", "22 Ldw:11 Ldw,23 Ldw,51 Ldw", "4 Ldw"),
    ("14lw", 1918): (10, "25 February", "21 Ldw:10 Ldw,38 Ldw,346", "217"),
    ("15lw", 1918): (10, "1 January", "10 Ldw:12 Ldw,53 Ldw,55 Ldw", "15 Ldw"),
    ("19lw", 1918): (11, "1 January", "91 Res:383 Ldw,385 Ldw,388 Ldw", "91"),
    ("20lw", 1918): (12, "1 January", "9 Ers:384 Ldw,386 Ldw,387 Ldw", "282"),
    ("21res", 1918): (12, "8 March", "41 Res:80 Res,87 Res,88 Res", "21 Res"),
    ("35res", 1918): (14, "9 March", "167:420,421,438", "35 Res"),
    ("46lw", 1918): (16, "2 April", "46 Ldw:101 Ldw,103 Ldw,105 Ldw", "246"),
    ("93id", 1918): (18, "1 March", "215:433,434,342", "253 Ldw"),
    ("215id", 1918): (22, "22 March", "61 Res:224 Res,71 Ldw,2 Res. Ers", "274"),
}
# Dates of mobilization orders for the second series of reserve divisions.
winter = {
    75: (17, 55, 57),
    76: (17, 56, 58),
    77: (17, 59, 60),
    78: (17, 61, 62),
    79: (17, 63, 64),
    80: (17, 65, 66),
    81: (17, 67, 68),
    82: (18, 69, 70),
}
autumn = {k + "res" for k in map(str, range(43, 55))} | {
    "1blw",
    "6blw",
    "5lw",
    "18lw",
    "6bres",
    "1mar",
    "2mar",
    "39res",
    "marine",
}
autumn.update(f"{n}res" for n in winter)
corps = {
    43: "XXII",
    45: "XXIII",
    47: "XXIV",
    49: "XXV",
    51: "XXVI",
    53: "XXVII",
    75: "XXXVIII",
    77: "XXXIX",
    79: "XL",
    81: "XLI",
}

# Only original state contingents that can be identified securely are marked.
states = {
    "Bavaria": {"bcd", "bers", "1blw", "2blw", "6blw"}
    | {str(n) + "bav" for n in range(1, 17)}
    | {str(n) + "bres" for n in range(1, 10)},
    "Saxony": {
        "23id",
        "24id",
        "32id",
        "40id",
        "23res",
        "24res",
        "53res",
        "19ers",
        "46lw",
        "47lw",
        "123id",
        "192id",
        "219id",
        "241id",
    },
    "Württemberg": {"26id", "27id", "26res", "26lw", "243id", "242id"},
    "Baden": {"28id", "29id", "28res", "8lw", "240id"},
    "Hesse": {"25id", "25res"},
    "Prussia": {
        "1gd",
        "2gd",
        "3gd",
        "4gd",
        "5gd",
        "1gres",
        "2gres",
        "gers",
        "gcd",
        "1id",
        "2id",
        "3id",
        "4id",
        "5id",
        "6id",
        "7id",
        "8id",
        "9id",
        "10id",
        "11id",
        "12id",
        "13id",
        "14id",
        "15id",
        "16id",
        "18id",
        "19id",
        "20id",
        "21id",
        "22id",
        "33id",
        "34id",
        "35id",
        "36id",
        "37id",
        "41id",
    },
}


def cite(r, page):
    ref = [
        f"Ruhmeshalle unserer alten Armee · Kriegsgliederung, p. {page + 339}",
        GERMAN + "#page=" + str(page),
    ]
    if ref not in r["sources"]:
        r["sources"].append(ref)


def extra(r, note):
    r["note"] = (r.get("note", "") + " " + note).strip()


def manual(r, key, y, cats):
    if (key, y) in dated:
        page, day, reg, art = dated[key, y]
        cite(r, page)
        r["date"] = day + " " + str(y)
        cats.clear()
        for band in reg.split("|"):
            b, units = band.split(":")
            cats["Infantry"].extend((b, z) for z in units.split(","))
        if art:
            cats["Artillery"] = [("", art + " F. A. Rgt")]
        extra(r, "This chart follows the German order of battle for the date shown.")
    if y == 1918 and key in ("89id", "95id"):
        extra(r, "The AEF return identifies only part of the infantry in 1918.")
    if y == 1914:
        n = int(r["short"]) if r["short"].isdecimal() else 0
        if key in [f"{n}res" for n in winter]:
            page, g1, g2 = winter[n]
            cite(r, page)
            r["date"] = "29 December 1914"
            cats["Infantry"] = [
                (str(n) + " Res", str(k) + " Res") for k in range(3 * (n - 75) + 249, 3 * (n - 75) + 252)
            ]
            cats["Artillery"] = [("", str(i) + " Res. F. A. Rgt. (6 Btries.)") for i in [g1, g2]]
            cats["Cavalry"] = [("", str(n) + " Res. Cav. Detch")]
            engineers = {
                75: [75],
                76: [76, 77],
                77: [78, 79],
                78: [80],
                79: [81],
                80: [82, 83],
                81: [84, 85],
                82: [86],
            }
            cats["Engineers"] = [("", str(i) + " Res. Pion. Co") for i in engineers[n]]
            cats["Odd"] = [("", str(n) + " Res. Cyclist Co")]
            extra(
                r,
                "The German return lists the new division in December. The AEF begins its field history in the winter of 1914–15.",
            )
        if key.endswith("res") and (43 <= n <= 54 or n in winter):
            r["corps"] = corps[n if n % 2 else n - 1] + " Reserve Corps"
            if n < 75:
                r["date"] = "Autumn 1914"
                cite(r, 15 if n < 46 else 16 if n < 53 else 17)
        if key == "39res":
            cite(r, 15)
            r["date"] = "20 November 1914"
            cats["Infantry"] = [
                ("9 Bav. Ers", "1 Bav. Ers"),
                ("", "3 Bav. Ers"),
                ("1 Bav. Res", "80 Ldw"),
                ("", "81 Ldw"),
            ]
            extra(
                r,
                "The German history dates this formation to October. The AEF follows its subsequent organization from February 1915.",
            )
        if key == "5lw":
            cite(r, 6)
            r["title"] = "Division Waldow"
            r["date"] = "25 October 1914"
            extra(r, "The Metz garrison supplied the infantry of the later 5th Landwehr Division.")
        if key == "1blw":
            cite(r, 4)
            r["date"] = "4 December 1914"
        if key == "6blw":
            cite(r, 7)
            r["date"] = "Autumn 1914"
            r["title"] = "Landwehr troops in the Vosges"
            r["kind"] = "other"
            extra(
                r,
                "The German history dates the 6th Bavarian Landwehr Division to January 1915. The AEF groups Bavarian and Württemberg Landwehr units here. Their brigade attachments changed during the campaign.",
            )
        if key == "6bres":
            cite(r, 7)
            r["date"] = "Autumn 1914"
        if key == "18lw":
            cite(r, 11)
            r["title"] = "Division Bredow"
            r["date"] = "5 September 1914"
            cats["Infantry"] = [("19 Ldw", "47 Ldw"), ("", "72 Ldw"), ("", "133 Ldw")]
            cats["Engineers"] = [("", "2 Res. Co. 1 Pions"), ("", "2 Res. Co. 26 Pions")]
            extra(r, "This was the predecessor of the 18th Landwehr Division.")
    if key == "5ers" and y == 1915:
        r["title"] = "Division Basedow"
        extra(r, "The command later became the 5th Ersatz Division.")
    if key == "243id" and y < 1917:
        r.update(id="8ers", short="8", title="8th Ersatz Division", kind="ersatz")
        extra(r, "The army redesignated this formation as the 243rd Infantry Division in 1917.")
        cite(r, 23)
    if key == "243id" and y == 1917:
        extra(r, "The 8th Ersatz Division became the 243rd Infantry Division on 1 April.")
        cite(r, 23)
    if key == "255id" and y < 1917:
        r.update(title="Metz Detachment", kind="other", short="Metz")
        extra(r, "This detachment supplied the framework for the 255th Infantry Division in 1917.")
    if (key in ("183id", "185id", "187id", "192id") and y == 1915) or (
        key in ("29lw", "38lw", "44lw") and y < 1917
    ):
        r.update(title=r["title"].replace("Division", "Brigade"), level="brigade")
        extra(
            r,
            "This independent brigade later became a division. The AEF records its earlier regiments under the division’s heading.",
        )
    if key == "301id":
        r.update(title="Division Command 301", kind="other", station="Vosges")
        extra(
            r,
            "The headquarters controlled attached troops. These assignments varied, and the command had no permanent infantry regiments.",
        )
        if y == 1918:
            cite(r, 23)
            cats["Infantry"] = [("55 Ldw", "2 Bav. Ers"), ("", "10 Ldw"), ("", "56 Ldw"), ("", "48 Landst")]
            r["date"] = "11 June 1918"
    if key == "302id":
        r.update(
            title="Division Command 302" if y > 1916 else "Division Hippel", kind="other", station="Macedonia"
        )
        cite(r, 24)
        extra(r, "The command included Bulgarian troops. Only the German units are shown.")
        if y == 1916:
            cats["Infantry"] = [("", "11 Gren"), ("", "42"), ("", "10 Jag")]
            r["date"] = "Late 1916"
    if key == "303id":
        r.update(station="Occupation forces")
        cite(r, 24)
        if y == 1917:
            r["date"] = "20 October 1917"
            return {
                "Landsturm battalions": [
                    unit("Landsturm battalion " + str(i), level="bn", bns=1, mg=0) for i in range(1, 10)
                ],
                "Artillery": [
                    unit("58th Reserve Field Artillery Regiment", "art"),
                    unit("44th Landwehr Foot Artillery Battalion", "heavy", "bn"),
                ],
            }
        r["date"] = "23 March 1918"
        return {
            "Landsturm troops": [
                "37th Landsturm Infantry Regiment",
                "115th Landsturm Infantry Regiment",
                unit("Landsturm Battalion", level="bn", bns=1, mg=0),
            ],
            "Artillery": [
                unit("28th Foot Artillery Battalion", "heavy", "bn"),
                unit("77th Foot Artillery Battalion", "heavy", "bn"),
            ],
        }
    if key == "ostsee":
        r.update(station="Finland", date="19 April 1918", german="Ostsee-Division")
        cite(r, 24)
        extra(
            r,
            "The staff of the 12th Landwehr Division commanded this expedition. The task force included units drawn from several formations.",
        )
        return {
            "95th Reserve Infantry Brigade": [
                unit(t, "jaeger", "bn")
                for t in ["4th Jäger Battalion", "14th Jäger Battalion", "3rd Reserve Jäger Battalion"]
            ]
            + [
                unit("3rd Cyclist Battalion", "cyclist", "bn"),
                unit("228th Mountain Machine Gun Detachment", "mg", "co"),
            ],
            "2nd Cavalry Brigade": [
                unit(t, "cav")
                for t in ["1st Guard Uhlan Regiment", "3rd Guard Uhlan Regiment", "Saxon Carabinier Regiment"]
            ],
            "3rd Guard Cavalry Brigade": [
                "255th Reserve Infantry Regiment",
                unit("5th Cyclist Battalion", "cyclist", "bn"),
                unit("6th Battery, 8th Field Artillery Regiment", "art", "co"),
                unit("7th Battery, 8th Field Artillery Regiment", "art", "co"),
                unit("3rd Company, 2nd Pioneer Battalion", "pioneer", "co"),
            ],
        }
    if key == "alpen":
        r.update(title="Alpine Corps", german="Alpenkorps")
        extra(
            r,
            "Despite its name, the Alpenkorps operated as a division. The Jäger units under its brigades were regiments.",
        )
        cite(r, 24)
    if key == "jaeger":
        cite(r, 3)
        extra(
            r,
            "The AEF table misprints its final year as 1919. The divisional history and German return identify the wartime formation.",
        )
    if key == "12lw" and y == 1918:
        cite(r, 9)
        extra(
            r,
            "The divisional staff departed for Finland in March. The AEF later identified the 87th Landwehr Regiment but could not confirm a reconstituted division.",
        )
    if key == "29lw" and y == 1917:
        extra(
            r,
            "The AEF narrative dates the expansion of the independent brigade to about November. The annual table omits its 1917 column, so only the two constituent regiments are shown.",
        )
    if key == "47lw" and y == 1916:
        cite(r, 16)
        r["date"] = "2 September 1916"
        cats["Infantry"] = [("47 Ldw", "104 Ldw"), ("", "106 Ldw"), ("", "391")]
    if key == "47lw" and y == 1915:
        extra(
            r,
            "The AEF describes this two-regiment command as a division from autumn 1915. The German history gives the expanded formation for September 1916.",
        )
        r.update(title="47th Mixed Landwehr Brigade", level="brigade")
        cite(r, 16)
    if key == "24lw" and y == 1918:
        extra(r, "This early-year roster precedes the dissolution of the command.")
    if key == "205id" and y == 1918:
        extra(r, "The two 1918 columns record a change from the 439th Regiment to the 329th.")
    if key == "212id" and y == 1918:
        extra(
            r,
            "The AEF identifies only the 182nd Infantry Regiment in its 1918 table. The division served in Romania and then north of Kherson.",
        )
    if key == "95id" and y == 1918:
        cite(r, 19)
        cats["Infantry"].append(("", "430 Ldw"))
        extra(
            r,
            "The April narrative places the 430th Landwehr Regiment near Glukhov. It also appears in the German return of December 1917.",
        )
    if key == "227id":
        cite(r, 22)
        cats["Infantry"] = [("49 Ldw", "417"), ("", "441 Res"), ("", "477")]
        if y == 1918:
            r["sources"].append(
                [
                    "227. Infanterie-Division · 3 November 1918",
                    "https://de.wikipedia.org/wiki/227._Infanterie-Division_(Deutsches_Kaiserreich)",
                ]
            )
            extra(r, "The German order of battle also places Reserve Infantry Regiment 441 in the brigade.")
    if key == "22lw" and y == 1918:
        r["date"] = "27 January 1918"
        r["sources"].append(
            [
                "22. Landwehr-Division · 27 January 1918",
                "https://de.wikipedia.org/wiki/22._Landwehr-Division_(Deutsches_Kaiserreich)",
            ]
        )
        extra(
            r,
            "The January roster precedes the AEF postal-sector return. The division advanced into Ukraine the following month.",
        )
        return {
            "6th Landwehr Brigade": [
                "10th Landsturm Infantry Regiment",
                "34th Landwehr Infantry Regiment",
                "49th Landwehr Infantry Regiment",
            ],
            "Divisional troops": [
                unit("1st Squadron, 8th Uhlan Regiment", "cav", "co"),
                unit("219th Field Artillery Regiment", "art"),
                unit("422nd Pioneer Battalion", "pioneer", "bn"),
            ],
        }
    if key == "218id" and y == 1918:
        cite(r, 22)
        r["date"] = "January 1918"
        extra(
            r,
            "The German return places the 204th Reserve Regiment with this brigade until 12 April. The November AEF postal-sector list covers fewer units.",
        )
        return {
            "62nd Infantry Brigade": [
                "256th Reserve Infantry Regiment",
                "5th Landwehr Infantry Regiment",
                "204th Reserve Infantry Regiment",
            ],
            "Divisional troops": [
                unit("4th Squadron, 1st Guard Dragoon Regiment", "cav", "co"),
                unit("85th Field Artillery Regiment", "art"),
                unit("2nd Reserve Company, 26th Pioneer Battalion", "pioneer", "co"),
            ],
        }
    if key == "243id" and y == 1917:
        cats["Cavalry"] = [("", "3 Sqn. 19 Uhlan Rgt")]
    if key == "1gd" and y == 1918:
        cite(r, 3)
        cats["Artillery"] = [
            (b, "1 Abt. 1 Gd. Ft. A. Rgt" if "L. Gd." in u else u) for b, u in cats["Artillery"]
        ]
    if key == "1gres" and y == 1918:
        cats["Cavalry"].append(("", "1 Sqn. Gd. Res. Drag. Rgt"))
    if key == "23res" and y == 1915:
        cats["Infantry"] = [(b, "101 Res" if u == "100 Res" else u) for b, u in cats["Infantry"]]
        cite(r, 12)
    if (key, y) in {
        ("15id", 1916),
        ("16res", 1916),
        ("215id", 1916),
        ("217id", 1916),
        ("243id", 1916),
        ("255id", 1917),
        ("302id", 1917),
    }:
        extra(
            r,
            "The infantry list follows the last grouping in the annual table. Several regiments changed assignment during the year.",
        )
    if y == 1918 and key == "17lw":
        extra(r, "The AEF return covers a postal sector. Units serving elsewhere may be absent.")
    if y == 1918 and key in (
        "bers",
        "9bres",
        "10bav",
        "14bav",
        "25res",
        "33res",
        "43res",
        "46res",
        "47res",
        "53res",
        "54res",
        "77res",
        "78res",
        "101id",
        "108id",
        "109id",
        "183id",
        "197id",
        "201id",
        "211id",
        "222id",
        "223id",
        "225id",
        "226id",
        "233id",
        "235id",
    ):
        extra(r, "The AEF recorded this organization when the division disbanded.")


def marine(r, key, y):
    if key == "marine":
        r.update(date="8 October 1914", german="Marine-Division", station="Antwerp")
        cite(r, 3)
        extra(
            r,
            "The two naval artillery regiments operated as infantry. The navy reorganized the division into two formations in November.",
        )
        return {
            "Marine Infantry Brigade": ["1st Marine Infantry Regiment", "2nd Marine Infantry Regiment"],
            "Naval Artillery Brigade": ["1st Naval Artillery Regiment", "2nd Naval Artillery Regiment"],
        }
    r.update(corps="Marinekorps Flandern", german=r["short"] + ". Marine-Division")
    cite(r, 4 if key == "1mar" else 5)
    if key == "3mar":
        if y == 1917:
            r["date"] = "1 July 1917"
        return {"Marine Infantry Brigade": [ordinal(i) + " Marine Infantry Regiment" for i in [1, 2, 3]]}
    if y == 1914:
        r["date"] = "12 December 1914"
    if y == 1918:
        r["date"] = "19 October 1918"
    extra(
        r,
        "The navy rotated units between the coastal and inland fronts. The brigades here follow the German order of battle.",
    )
    if key == "1mar":
        groups = {}
        if y < 1917:
            groups["Marine Infantry Brigade"] = [
                "1st Marine Infantry Regiment",
                "2nd Marine Infantry Regiment",
            ]
        for i in (1, 2):
            s = ordinal(i)
            groups[s + " Marine Brigade"] = [s + " Sailors’ Regiment", s + " Naval Artillery Regiment"]
            if y == 1918:
                groups[s + " Marine Brigade"].append(unit(s + " Coastal Battalion", level="bn", bns=1))
        if y == 1918:
            groups["2nd Marine Brigade"].append(unit("3rd Coastal Battalion", level="bn", bns=1))
            groups["Naval troops"] = [
                "6th Sailors’ Regiment",
                unit("1st Marine Pioneer Company", "pioneer", "co"),
                unit("4th Marine Pioneer Company", "pioneer", "co"),
            ]
        else:
            groups["Divisional troops"] = [
                unit("1st Landwehr Squadron, X Corps", "cav", "co"),
                unit("1st Landwehr Field Artillery Battalion, X Corps", "art", "bn"),
                unit("2nd Marine Pioneer Company", "pioneer", "co"),
            ]
        return groups
    if y < 1917:
        return {
            "3rd Marine Brigade": ["3rd Marine Infantry Regiment", "3rd Sailors’ Regiment"],
            "4th Marine Brigade": ["4th Sailors’ Regiment", "5th Sailors’ Regiment"],
            "Divisional troops": [
                unit("3rd Landwehr Squadron, IX Corps", "cav", "co"),
                unit("1st Marine Field Battery", "art", "co"),
                unit("2nd Marine Field Battery", "art", "co"),
                unit("3rd Marine Pioneer Company", "pioneer", "co"),
            ],
        }
    groups = {"3rd Marine Brigade": [ordinal(n) + " Sailors’ Regiment" for n in [3, 4, 5]]}
    if y == 1918:
        groups["Divisional troops"] = [
            unit("4th Squadron, 10th Hussar Regiment", "cav", "co"),
            unit("258th Landwehr Field Artillery Regiment", "art"),
            unit("2nd Marine Pioneer Battalion", "pioneer", "bn"),
        ]
    return groups


def mounted(r, key, cats):
    cite(r, 26 if key in ("7cd", "8cd", "9cd") else 25)
    if key in ("gcd", "6cd", "7cd"):
        name = r["title"].replace("Cavalry Division", "Cavalry Rifle Division")
        r.update(
            title=name,
            german=("Garde-" if key == "gcd" else r["short"] + ". ") + "Kavallerie-Schützen-Division",
        )
        if key == "gcd":
            r["date"] = "7 May 1918"
            brigades = [
                (11, ["Guard Cuirassier", "1 Cuirassier", "8 Drag"]),
                (14, ["5 Uhlan", "11 Hus", "8 Hus"]),
                (38, ["4 Cuirassier", "2 Mounted Jag", "6 Mounted Jag"]),
            ]
        elif key == "6cd":
            r["date"] = "3 May 1918"
            brigades = [
                (3, ["2 Cuirassier", "12 Hus", "9 Uhlan"]),
                (5, ["7 Cuirassier", "2 Drag", "3 Uhlan"]),
                (45, ["13 Hus", "13 Mounted Jag", "7 Res. Drag"]),
            ]
        else:
            r["date"] = "27 May 1918"
            brigades = [
                (28, ["11 Uhlan", "15 Uhlan", "4 Res. Uhlan"]),
                (30, ["15 Drag", "25 Drag", "9 Hus"]),
                (41, ["4 Uhlan", "5 Cuirassier", "26 Drag"]),
            ]
        extra(
            r,
            "The dismounted regiments fought at battalion strength. Each cavalry rifle command grouped three of these units.",
        )
        return {
            ordinal(b) + " Cavalry Rifle Command": [unit(squadron(s), "cav", "bn", foot=True) for s in regs]
            for b, regs in brigades
        }
    if key == "4cd":
        r["date"] = "10 June 1918"
        extra(
            r,
            "The German return lists three Landwehr infantry regiments under the 39th Cavalry Brigade. The division retained its cavalry designation.",
        )
        return {
            "39th Cavalry Brigade": [
                "38th Landwehr Infantry Regiment",
                "40th Landwehr Infantry Regiment",
                "436th Landwehr Infantry Regiment",
            ],
            "143rd Artillery Command": [
                unit("IV Battalion, 8th Field Artillery Regiment", "art", "bn"),
                unit("IV Battalion, 19th Field Artillery Regiment", "art", "bn"),
            ],
            "Divisional troops": [unit("170th Mountain Trench Mortar Company", "mortar", "co")],
        }
    if key == "1cd":
        r["date"] = "1 January 1918"
        return {
            "Leib Hussar Brigade": [unit(ordinal(i) + " Leib Hussar Regiment", "cav") for i in [1, 2]],
            "2nd Cavalry Brigade": [
                unit("12th Uhlan Regiment", "cav"),
                unit("9th Mounted Jäger Regiment", "cav"),
            ],
            "18th Cavalry Brigade": [
                unit("3rd Cuirassier Regiment", "cav"),
                unit("1st Dragoon Regiment", "cav"),
            ],
            "Divisional artillery": [
                unit("Horse Artillery Battalion, 1st Field Artillery Regiment", "horseArt", "bn"),
                unit("Horse Artillery Battalion, 35th Field Artillery Regiment", "horseArt", "bn"),
            ],
        }
    if key == "bcd":
        r["date"] = "1 June 1918"
        return {
            "5th Bavarian Cavalry Brigade": [
                unit(ordinal(i) + " Bavarian Chevauleger Regiment", "cav") for i in [1, 6]
            ],
            "Divisional troops": [
                unit("Bavarian Horse Artillery Battalion, 5th Field Artillery Regiment", "horseArt", "bn"),
                unit("1st Bavarian Cavalry Pioneer Detachment", "pioneer", "co"),
                unit("2nd Bavarian Cavalry Pioneer Detachment", "pioneer", "co"),
            ],
        }
    if key == "2cd":
        return {
            "22nd Cavalry Brigade": [
                unit("5th Dragoon Regiment", "cav"),
                unit("14th Hussar Regiment", "cav"),
            ],
            "25th Cavalry Brigade": [
                unit("23rd Guard Dragoon Regiment", "cav"),
                unit("24th Leib Dragoon Regiment", "cav"),
            ],
            "7th Bavarian Cavalry Brigade": [
                unit("4th Bavarian Chevauleger Regiment", "cav"),
                unit("5th Bavarian Chevauleger Regiment", "cav"),
            ],
        }
    dates = {"5cd": "28 February", "8cd": "5 April", "9cd": "3 March"}
    extra(
        r,
        "The AEF names these units in its final cavalry table. The German history records dissolution on "
        + dates[key]
        + " 1918. The regiments fought on foot during the late war.",
    )
    r["date"] = "Early 1918"
    groups = defaultdict(list)
    for b, s in cats["Cavalry"]:
        if b:
            current = numbered(expand(b)) + " Brigade"
        s = s.replace("2 Jager", "2 Mounted Jag").replace("6 Jag", "6 Mounted Jag")
        groups[current].append(unit(squadron(s), "cav", "bn", foot=True))
    return groups


def make(key, year, cats):
    title, kind, short, page = histories[key]
    sources = []
    if page:
        sources.append(
            [f"U.S. Army · Histories of 251 German Divisions · p. {page}", AEF + "#Page_" + str(page)]
        )
    r = {
        "year": year,
        "id": key,
        "title": title,
        "kind": kind,
        "short": short,
        "date": str(year),
        "sources": sources,
    }
    state = next((s for s, ids in states.items() if key in ids), None)
    if state:
        r["state"] = state
    groups = manual(r, key, year, cats)
    if kind == "marine":
        groups = marine(r, key, year)
        if key == "3mar":
            supplementary(r, groups, cats)
    elif kind == "cavalry":
        groups = mounted(r, key, cats)
        if key in ("gcd", "6cd", "7cd", "2cd"):
            supplementary(r, groups, cats)
    elif not groups:
        groups = infantry(key, year, cats["Infantry"])
        supplementary(r, groups, cats)
    r["groups"] = []
    for label, units in groups.items():
        if not units:
            continue
        kinds = {u["kind"] if isinstance(u, dict) else "inf" for u in units}
        branch = next(iter(kinds)) if len(kinds) == 1 else "support"
        if branch == "support":
            units = [{"title": u, "kind": "inf"} if isinstance(u, str) else u for u in units]
        g = {"title": label, "kind": branch, "units": units}
        if re.match(r"^\d+", label):
            g["short"] = re.match(r"^\d+", label)[0]
        r["groups"].append(g)
    assert r["groups"] and r["sources"], r
    return r


all_rows = [make(k, y, cats) for (k, y), cats in records.items() if y >= 1915 or k in autumn]
all_rows.sort(key=lambda r: (r["year"], r["kind"], int(r["short"]) if r["short"].isdigit() else 0))
assert len(all_rows) == len({(row["year"], row["id"]) for row in all_rows})
for row in all_rows:
    seen = set()
    for group in row["groups"]:
        for child in group["units"]:
            name = child if isinstance(child, str) else child["title"]
            assert name not in seen and "?" not in name and "|" not in name, (row["year"], row["id"], name)
            assert not isinstance(child, str) or group["kind"] == "inf"
            seen.add(name)
print(Counter(row["year"] for row in all_rows))

# Store one self-contained record per line. No network or build step is
# needed when browsing the index locally.
with dest.open("w", encoding="utf-8", newline="\n") as stream:
    stream.write(
        '"use strict";\n// Generated from the AEF annual tables and German returns by scripts/empire-war.py.\n'
    )
    stream.write("window.EmpireWar = [\n")
    for row in all_rows:
        stream.write("  " + json.dumps(row, ensure_ascii=False, separators=(",", ":")) + ",\n")
    stream.write("];\n")
