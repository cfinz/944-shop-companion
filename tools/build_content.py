#!/usr/bin/env python3
"""Turn a wget mirror of clarks-garage.com into the app's offline content.

Usage: python3 tools/build_content.py <mirror-dir> <repo-dir>

<mirror-dir> holds the host folder(s) wget made (clarks-garage.com/, www.clarks-garage.com/).
Writes:
  <repo-dir>/content/...         images, PDFs and other files the pages use
  <repo-dir>/data/pages.json     every page as cleaned HTML + plain text for search
  <repo-dir>/data/files.json     list of every offline file (used by the service worker)
"""
import json, os, re, shutil, sys
from urllib.parse import urljoin, urlparse, unquote
from bs4 import BeautifulSoup, Comment

MIRROR, REPO = sys.argv[1], sys.argv[2]
HOSTS = ["clarks-garage.com", "www.clarks-garage.com"]
SKIP_PAGES = {"menu3.htm", "index.html", "search.html", "chat.htm"}  # frameset/menu/dynamic pages
KEEP_ATTRS = {"href", "src", "alt", "colspan", "rowspan", "id", "name", "title"}

def norm(p):
    p = unquote(p).lstrip("/")
    p = re.sub(r"^\./", "", p)
    return p

# 1. inventory every downloaded file (merge hosts; first wins)
files = {}
for h in HOSTS:
    root = os.path.join(MIRROR, h)
    if not os.path.isdir(root):
        continue
    for d, _, fs in os.walk(root):
        for f in fs:
            full = os.path.join(d, f)
            rel = os.path.relpath(full, root).replace(os.sep, "/")
            files.setdefault(rel, full)
lower = {k.lower(): k for k in files}

def find(rel):
    rel = norm(rel)
    if rel in files: return rel
    return lower.get(rel.lower())

def is_page(rel):
    return re.search(r"\.html?$", rel, re.I) is not None

pages, used = {}, set()

def resolve(page_rel, href):
    """-> (kind, target, anchor) kind in page|file|ext|none"""
    href = (href or "").strip().replace("\t", "").replace("\\", "/")
    if not href or href.lower().startswith(("javascript:", "mailto:")):
        return ("none", None, None)
    base = "https://clarks-garage.com/" + page_rel
    u = urlparse(urljoin(base, href))
    host = (u.hostname or "").lower()
    if host not in HOSTS:
        return ("ext", urljoin(base, href), None)
    path = norm(u.path) or "index.html"
    if path in ("", "index.html", "index.htm"): path = "home2.htm"
    hit = find(path)
    anchor = u.fragment or None
    if hit and is_page(hit) and hit not in SKIP_PAGES:
        return ("page", hit, anchor)
    if hit and not is_page(hit):
        return ("file", hit, None)
    # not downloaded: link to the live site
    return ("ext", "https://clarks-garage.com/" + path + (("#" + anchor) if anchor else ""), None)

for rel in sorted(files):
    if not is_page(rel) or rel in SKIP_PAGES:
        continue
    b = open(files[rel], "rb").read()
    try: raw = b.decode("utf-8")
    except UnicodeDecodeError: raw = b.decode("cp1252", errors="replace")
    raw = re.sub("\ufffd(?= ?(19|20)\\d\\d)", "\u00a9", raw).replace("\ufffd", "")
    soup = BeautifulSoup(raw, "lxml")
    title = (soup.title.get_text(" ", strip=True) if soup.title else rel)
    body = soup.body or soup
    for t in body.find_all(["script", "style", "noscript", "meta", "link", "map", "object", "embed", "iframe", "form", "input", "select", "button"]):
        t.decompose()
    for c in body.find_all(string=lambda s: isinstance(s, Comment)):
        c.extract()
    # printable-version block (links to pdf-manual) is redundant offline
    for img in body.find_all("img", src=re.compile(r"print\.gif", re.I)):
        blk = img.find_parent("center") or img.find_parent("a")
        if blk: blk.decompose()
    for s in body.find_all(string=re.compile(r"Acrobat Printable Version")):
        s.extract()
    # the red title banner: use its text as the heading
    heading = None
    for td in body.find_all(["td", "th"]):
        bg = (td.get("bgcolor") or "").lower().lstrip("#")
        if bg in ("ff0000", "red"):
            txt = td.get_text(" ", strip=True)
            if txt and not heading:
                heading = txt
                tbl = td.find_parent("table")
                if tbl and len(tbl.find_all("td")) <= 2:
                    tbl.decompose()
            break
    # tags: unwrap presentational wrappers
    for t in body.find_all(["font", "o:p", "span"]):
        t.unwrap()
    for t in body.find_all("center"):
        t.name = "div"; t["class"] = "c"
    # images
    for img in body.find_all("img"):
        kind, target, _ = resolve(rel, img.get("src"))
        if kind == "file":
            used.add(target)
            w, h = img.get("width"), img.get("height")
            img.attrs = {"src": "content/" + target, "alt": img.get("alt") or "", "loading": "lazy"}
            if w and str(w).isdigit(): img["width"] = w
            if h and str(h).isdigit(): img["height"] = h
        else:
            img.decompose()
    # links
    for a in body.find_all("a"):
        href = a.get("href")
        name = a.get("name")
        kind, target, anchor = resolve(rel, href) if href else ("none", None, None)
        attrs = {}
        if name: attrs["id"] = "a-" + name
        if kind == "page":
            attrs["href"] = "#"
            attrs["data-p"] = target
            if anchor: attrs["data-a"] = anchor
        elif kind == "file":
            used.add(target)
            attrs["href"] = "content/" + target
            attrs["target"] = "_blank"; attrs["rel"] = "noopener"
        elif kind == "ext":
            attrs["href"] = target
            attrs["target"] = "_blank"; attrs["rel"] = "noopener"; attrs["class"] = "ext"
        elif href and href.startswith("#"):
            attrs["href"] = "#"; attrs["data-p"] = rel; attrs["data-a"] = href[1:]
        a.attrs = attrs
        if not attrs and not a.get_text(strip=True):
            a.unwrap()
    # strip presentational attributes everywhere
    for t in body.find_all(True):
        if t.name in ("img", "a"): continue
        keep = {k: v for k, v in t.attrs.items() if k in KEEP_ATTRS or (k == "class" and v == "c")}
        if t.name in ("td", "th"):
            al = (t.attrs.get("align") or "").lower()
            if al == "center": keep["class"] = "c"
        if "name" in keep and t.name != "a":
            keep["id"] = "a-" + keep.pop("name")
        t.attrs = keep
    # tables get a scroll wrapper
    for tbl in body.find_all("table"):
        if tbl.find_parent("table") is None:
            wrap = soup.new_tag("div"); wrap["class"] = "tw"
            tbl.wrap(wrap)
    html = body.decode_contents() if body.name == "body" else str(body)
    html = re.sub(r"(\s*<p>\s*(</p>)?\s*){2,}", "<p></p>", html, flags=re.I)
    html = re.sub(r"\n\s*\n+", "\n", html).strip()
    text = re.sub(r"\s+", " ", BeautifulSoup(html, "lxml").get_text(" ")).strip()
    fix = lambda x: re.sub("\ufffd(?= ?(19|20)\\d\\d)", "\u00a9", x).replace("\ufffd", "")
    html, text, title = fix(html), fix(text), fix(title)
    if heading: heading = fix(heading)
    pages[rel] = {"t": title, "h1": heading or title, "html": html, "text": text}

# 2. copy used files
out_c = os.path.join(REPO, "content")
if os.path.isdir(out_c): shutil.rmtree(out_c)
total = 0
for rel in sorted(used):
    dst = os.path.join(out_c, rel)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copyfile(files[rel], dst)
    total += os.path.getsize(dst)

os.makedirs(os.path.join(REPO, "data"), exist_ok=True)
with open(os.path.join(REPO, "data", "pages.json"), "w") as f:
    json.dump(pages, f, ensure_ascii=False, separators=(",", ":"))
with open(os.path.join(REPO, "data", "files.json"), "w") as f:
    json.dump(sorted("content/" + u for u in used), f, separators=(",", ":"))
print(f"pages: {len(pages)}  files copied: {len(used)}  bytes: {total:,}")
missing = [p for p in pages if not pages[p]["text"]]
if missing: print("empty pages:", missing)
