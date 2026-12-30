"""Rebuild the file:// index of existing division charts and infantry assignments.

Run with python -B scripts/build_cold_war_index.py. Requires beautifulsoup4.
No network access or changes to the original charts and timelines.
"""
import json
import re
from collections import defaultdict
from pathlib import Path
from bs4 import BeautifulSoup
import build_infantry_timelines as timeline

ROOT = Path(__file__).resolve().parents[1] / 'milhist' / 'unit_indexes'
OUTPUT = ROOT / 'cold-war' / 'references.js'


def key(code):
    match = re.fullmatch(r'(d|a|ab|aa|cav|b)(\d+)', code)
    if match:
        return match[2] + {'d':'ID', 'a':'AD', 'ab':'ID', 'aa':'ID', 'cav':'CD', 'b':'BDE'}[match[1]]
    return {'berlin':'Berlin', 'm10':'10ID'}.get(code)


def assignments():
    # The pre-9/11 chart has a distinct cutoff from the 2001 year-end chart.
    # A parent relationship alone never puts a unit in a particular theater.
    values = defaultdict(list)
    september = defaultdict(list)

    def add(parent, start, end, regiment, element):
        first = max(1946, int(start[:4]))
        last = min(2021, int(end[:4]) - 1)
        if parent and start <= '2001-09-10' < end:
            september[parent].append([2001, 2001, regiment, element])
        if parent and first <= last:
            values[parent].append([first, last, regiment, element])

    for n in range(1, 201):
        if timeline.is_numbering(n):
            continue
        for row in timeline.make_records(n):
            if not isinstance(row['b'], int) or row['kind'] in ('unknown', 'reported', 'inactive'):
                continue
            add(key(row['code']), row['start'], row['end'], n, row['b'])

    # The hand-maintained 26th was the prototype and has its own format.
    page = ROOT / 'US Infantry Regiments' / '26RGT_timeline.html'
    for row in BeautifulSoup(page.read_bytes(), 'html.parser').select('li.period[data-kind]'):
        parent = {'first':'1ID', 'second':'2ID', 'eighth':'8ID'}.get(row['data-kind'])
        add(parent, row['data-start'], row['data-end'], 26, {'one':1, 'two':2}.get(row['data-unit'], 0))
    return values, september


def board_1989(doc, cards):
    """Keep battalion groupings and original company pictures from the Mod 8 boards."""
    data, brigades = [], []
    for group in doc.select('.commands .command, #troops'):
        title = group.select_one('h3, h2').get_text(' ', strip=True)
        names = []
        for unit in group.select('li > .unit'):
            # Some independent companies have only a marker with an alt label.
            name = unit.get_text(' ', strip=True) or unit.img['alt'].removesuffix(' symbol')
            names.append(name)
            pictures = []
            for link in unit.parent.select('.company-card'):
                label = link.select_one('.long-name, span').get_text(' ', strip=True)
                pictures.append([label, link['href']])
            if pictures:
                if name in cards.setdefault(title, {}):
                    raise ValueError('Duplicate company roster: ' + name)
                cards[title][name] = pictures
        if names:
            data.append([title, names])
        elif 'Brigade' in title:
            brigades.append(title)
    if brigades:
        data.insert(0, ['Training brigades', brigades])
    if sum(len(v) for g in cards.values() for v in g.values()) != len(doc.select('.company-card')):
        raise ValueError('Missing company cards: ' + doc.title.get_text())
    return data


def charts():
    results = {}
    cards = {}
    for page in sorted((ROOT / 'US Divisions').glob('*_19[678]0s.html')):
        # These early snapshots are in Korea. Other boards have a specific date in
        # us-orders/data.js. Do not extrapolate their rosters to adjacent years.
        if page.stem in {'1CD_1960s', '7ID_1960s', '2ID_1960s'}:
            continue
        doc = BeautifulSoup(page.read_bytes(), 'html.parser', from_encoding='utf-8')
        if page.stem.endswith('_1980s'):
            images = {}
            results[page.name] = board_1989(doc, images)
            if images:
                cards[page.name] = images
            continue
        if not doc.select_one('.board-header h2'):
            continue
        data = []
        # The 1st Division page also carries a separate early 1970s board.
        for section in doc.select_one('.commands').select('.command'):
            title = section.select_one('h3 .unit span').get_text(strip=True)
            children = []
            for item in section.select('li .unit span'):
                for small in item.select('small'):
                    small.decompose()
                children.append(item.get_text(strip=True))
            if children:
                data.append([title, children])
            elif 'Battle Group' in title:
                data.append(['Berlin rotations', [title]])
        if data:
            results[page.name] = data
    return results, cards


def patches():
    values = {}
    for code, (file, _) in timeline.PATCHES.items():
        if key(code) and (ROOT / 'US Infantry Regiments' / 'images' / 'division-patches' / file).is_file():
            values[key(code)] = 'US%20Infantry%20Regiments/images/division-patches/' + file
    values['11ID'] = 'US%20Infantry%20Regiments/images/division-patches/11th-airborne.svg'
    values['12ID'] = 'US%20Infantry%20Regiments/images/division-patches/philippine.svg'
    for path in (ROOT / 'cold-war' / 'insignia').glob('*.png'):
        values[path.stem] = 'cold-war/insignia/' + path.name
    for era in ['1960s', '1945', '1970s']:
        for path in (ROOT / 'US Divisions' / era).glob('*/patch.png'):
            values.setdefault(path.parent.name, f'US%20Divisions/{era}/{path.parent.name}/patch.png')
    for path in (ROOT / 'US Infantry Regiments' / 'images' / 'division-patches').glob('d*-division.*'):
        values.setdefault(path.name[1:].split('-')[0] + 'ID', 'US%20Infantry%20Regiments/images/division-patches/' + path.name)
    return values


if __name__ == '__main__':
    boards, companies = charts()
    annual, september = assignments()
    with OUTPUT.open('w', encoding='utf-8', newline='\n') as out:
        out.write('// Generated by scripts/build_cold_war_index.py from the local unit indexes.\n')
        for name, data in [('patches', patches()), ('assignments', annual), ('septemberAssignments', september),
                           ('charts', boards), ('companyCards', companies)]:
            out.write(f'window.coldWar.{name} = {{\n')
            for k, v in sorted(data.items()):
                out.write(f'  "{k}": ' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) + ',\n')
            out.write('};\n')
