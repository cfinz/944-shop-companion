#!/usr/bin/env python3
"""Take a dated price snapshot for the Porsche part numbers Clark's Garage lists in its parts tables.

Source: FCP Euro. It publishes a sitemap of product pages whose addresses end in the Porsche part
number, and its robots.txt allows product pages, so this script reads the sitemap, matches part
numbers, and reads the price from each matching product page's structured data. One request every
3 seconds.

Not included, and why (checked 2026-11-30):
  * Suncoast Porsche Parts and Rennline: both sites sit behind a bot challenge page, so automated
    lookups aren't possible without getting around it, which we don't do.
  * Pelican Parts: its robots.txt disallows the search pages, and its sitemaps aren't organised by
    part number.

Usage: tools/price_snapshot.py            (writes data/prices.json)
"""
import gzip, json, re, sys, time, datetime, urllib.request
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
UA = "Mozilla/5.0 (X11; Linux x86_64) 944-shop-companion price snapshot"
PN = re.compile(r"\b(?:9\d\d|999|000|900)[ .-]?\d{3}[ .-]?\d{3}[ .-]?\d{2}\b")

def get(url):
    time.sleep(3)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read()
    return gzip.decompress(data) if url.endswith(".gz") else data

def part_numbers():
    pages = json.loads((ROOT / "data/pages.json").read_text())
    out = set()
    for v in pages.values():
        if not PN.search(v["text"]): continue
        soup = BeautifulSoup("<div>" + v["html"] + "</div>", "lxml")
        for tr in soup.find_all("tr"):
            if tr.find("tr"): continue
            cells = [c.get_text(" ", strip=True) for c in tr.find_all(["td", "th"], recursive=False)]
            if len(" · ".join(c for c in cells if c)) > 200: continue
            for c in cells:
                m = PN.search(c)
                if m: out.add(re.sub(r"[ .-]", "", m.group(0))); break
    return sorted(out)

def fcp(pns):
    index = get("https://www.fcpeuro.com/sitemap.xml.gz").decode()
    urls = []
    for sm in re.findall(r"<loc>([^<]+)</loc>", index):
        urls += re.findall(r"<loc>([^<]+)</loc>", get(sm).decode())
    found = {}
    for pn in pns:
        # the product address must end in the part number itself (not a kit built around it)
        hits = [u for u in urls if u.lower().replace("-", "").endswith(pn) and not u.rsplit("/", 1)[-1].startswith("clone-")][:3]
        for u in hits:
            try: html = get(u).decode("utf-8", "replace")
            except Exception as e: print("skip", u, e, file=sys.stderr); continue
            for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
                try: d = json.loads(m.group(1))
                except Exception: continue
                if not (isinstance(d, dict) and d.get("@type") == "Product"): continue
                offers = d.get("offers") or []
                offers = [offers] if isinstance(offers, dict) else offers
                o = next((o for o in offers if o.get("price")), None)
                if not o: break
                brand = (d.get("brand") or {}).get("name") or ""
                found.setdefault(pn, []).append({"seller": "FCP Euro", "brand": brand, "oem": brand == "Genuine Porsche",
                    "name": d.get("name", ""), "price": float(o["price"]), "url": u,
                    "stock": (o.get("availability") or "").rsplit("/", 1)[-1]})
                print(pn, o["price"], d.get("name"), file=sys.stderr)
                break
    return found

if __name__ == "__main__":
    pns = part_numbers()
    prices = fcp(pns)
    for v in prices.values(): v.sort(key=lambda e: e["price"])
    snap = {"asof": datetime.date.today().isoformat(), "checked": len(pns), "sellers": ["FCP Euro"], "prices": prices}
    (ROOT / "data/prices.json").write_text(json.dumps(snap, separators=(",", ":")))
    print(f"{len(prices)} of {len(pns)} part numbers priced", file=sys.stderr)
