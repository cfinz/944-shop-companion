#!/usr/bin/env bash
# Copies the web app into windows/www so the installer carries everything, PDFs included.
set -euo pipefail
cd "$(dirname "$0")"
W=www
rm -rf "$W" && mkdir -p "$W"
cp ../index.html ../app.js ../app.css ../manifest.webmanifest "$W"/
cp -r ../data ../fonts ../icons ../vendor ../content "$W"/
du -sh "$W"
