#!/usr/bin/env python3
"""Write index.html (GitHub Pages / installable app) and artifact.html (Claude artifact page) from shell-body.html."""
import os, sys
R = sys.argv[1] if len(sys.argv) > 1 else "."
body = open(os.path.join(R, "shell-body.html")).read()
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400..800&family=Barlow+Condensed:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap">'
open(os.path.join(R, "index.html"), "w").write(f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>944 Shop Companion</title>
<meta name="description" content="Offline Porsche 944 shop manual from Clark's Garage (clarks-garage.com), by Clark Fletcher. Used with permission.">
<meta name="robots" content="noindex, nofollow"><!-- unlisted until launch: remove this line and robots.txt to go live -->
<meta name="theme-color" content="#0f1113">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="944 Shop">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="app.css">
</head>
<body>
{body}</body>
</html>
""")
# The artifact has no service worker, so add a content hash to bust stale browser caches between versions.
import hashlib
def ver(f): return hashlib.sha1(open(os.path.join(R, f), "rb").read()).hexdigest()[:10]
abody = body.replace('src="app.js"', f'src="app.js?v={ver("app.js")}"')
open(os.path.join(R, "artifact.html"), "w").write(f"""<title>944 Shop Companion</title>
<meta name="claude:viewport-fit-sides" content="cover">
{FONTS}
<link rel="stylesheet" href="app.css?v={ver("app.css")}">
{abody}""")
print("wrote index.html, artifact.html")
