#!/usr/bin/env python3
"""Write sw.js with a precache list of every file the app needs offline."""
import hashlib, json, os, sys
R = sys.argv[1] if len(sys.argv) > 1 else "."
core = ["./", "index.html", "app.css", "app.js", "manifest.webmanifest", "data/pages.json", "data/files.json", "data/prices.json",
        "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "vendor/qrcode.js"] + ["fonts/" + f for f in sorted(os.listdir(os.path.join(R, "fonts")))] + ["icons/" + f for f in sorted(os.listdir(os.path.join(R, "icons"))) if f.startswith("ach-")]
files = [f for f in json.load(open(os.path.join(R, "data", "files.json"))) if not f.lower().endswith(".pdf")]  # PDFs are cached when first opened
h = hashlib.sha1()
for f in core[1:] + files:
    p = os.path.join(R, f)
    if os.path.isfile(p): h.update(open(p, "rb").read())
version = h.hexdigest()[:12]
tpl = open(os.path.join(R, "tools", "sw.template.js")).read()
out = tpl.replace("__VERSION__", version).replace("__CORE__", json.dumps(core)).replace("__FILES__", json.dumps(files))
open(os.path.join(R, "sw.js"), "w").write(out)
print("sw.js version", version, "files", len(core) + len(files))
