"""Cache the Soviet directory's linked pages outside the repository.

Run with Python 3 and requests. Existing HTML is reused. manifest.json maps
source URLs to relative paths in the cache and is written before any requests.
"""

import argparse
import json
import os
import tempfile
import time
from pathlib import Path
from urllib.parse import urlsplit

import requests


DIRECTORY = Path(__file__).resolve().parents[1] / "milhist/unit_indexes/soviet/directory.json"
DEFAULT_CACHE = Path(tempfile.gettempdir()) / "soviet-23-preview/raw"
DELAY = 0.55


def read_manifest():
    categories = json.loads(DIRECTORY.read_text(encoding="utf-8"))
    pages = {}
    for category in categories:
        for entry in category["units"] or [category]:
            url = entry["url"]
            parsed = urlsplit(url)
            path = parsed.path.lstrip("/")
            if (parsed.scheme != "https" or parsed.netloc != "www.ww2.dk"
                    or not path.startswith("new/") or not path.endswith(".htm")
                    or ".." in path or "\\" in path or parsed.query or parsed.fragment):
                raise ValueError(f"Unexpected source URL {url!r}")
            pages[url] = path
    if len({path.lower() for path in pages.values()}) != len(pages):
        raise ValueError("Source URLs would share a cache file")
    return pages


def save(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + ".part")
    temp.write_bytes(data)
    os.replace(temp, path)


def write_json(path, data):
    save(path, (json.dumps(data, indent=2) + "\n").encode("utf-8"))


def cached(path):
    return path.is_file() and path.stat().st_size > 0


def fetch(cache, pages):
    # A few representative pages first for testing while the cache fills.
    sample = ("gksv.htm", "gsfg.htm", "8gvoa.htm", "39gvmsd.htm", "6ogmsbr.htm",
              "1gvtd.htm", "1gvmsd.htm", "20gvoa.htm", "57gvmsd.htm")
    queue = sorted(pages, key=lambda u: Path(pages[u]).name not in sample)
    queue = [url for url in queue if not cached(cache / pages[url])]
    failures = {}
    print(f"{len(pages) - len(queue)} cached, {len(queue)} remaining", flush=True)
    with requests.Session() as session:
        session.headers.update({"User-Agent": "SovietFormationIndex/1.0 (offline history index)"})
        consecutive_errors = 0
        for index, url in enumerate(queue, 1):
            if index > 1:
                time.sleep(DELAY)
            for attempt in range(3):
                status = None
                wait = 3 * (2 ** attempt)
                try:
                    with session.get(url, timeout=(10, 25), allow_redirects=False) as response:
                        status = response.status_code
                        if status == 429:
                            after = response.headers.get("Retry-After", "")
                            wait = max(60, int(after) if after.isdecimal() else 0)
                        if status != 200:
                            raise ValueError(f"HTTP {status}")
                        data = response.content
                        if b"<html" not in data.lower():
                            raise ValueError("Not HTML")
                        save(cache / pages[url], data)
                    consecutive_errors = 0
                    break
                except (requests.RequestException, ValueError) as error:
                    print(f"{index}/{len(queue)} {url} {error}", flush=True)
                    time.sleep(wait)
                    if attempt == 2 or (status and status < 500 and status != 429):
                        failures[url] = str(error)
                        consecutive_errors += 1
                        break
            if index <= len(sample) or index % 25 == 0:
                print(f"{index}/{len(queue)} checked, {len(failures)} errors", flush=True)
            if consecutive_errors >= 3:
                print("Repeated failures. Check the host before resuming.", flush=True)
                break
    return failures


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, default=DEFAULT_CACHE)
    parser.add_argument("--check", action="store_true", help="Report coverage without downloading")
    args = parser.parse_args()
    pages = read_manifest()
    cache = args.cache
    if not args.check:
        write_json(cache / "manifest.json", pages)
        failures = fetch(cache, pages)
        write_json(cache / "errors.json", failures)
    missing = [url for url, path in pages.items() if not cached(cache / path)]
    print(f"{len(pages) - len(missing)}/{len(pages)} source pages cached at {cache}")
    for url in missing[:10]:
        print(f"Missing {url}")
    return int(bool(missing))


if __name__ == "__main__":
    raise SystemExit(main())
