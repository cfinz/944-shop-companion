#!/usr/bin/env bash
# Rebuild the app's offline content from a fresh, polite mirror of clarks-garage.com.
# Usage: tools/build.sh [mirror-dir]
set -euo pipefail
R="$(cd "$(dirname "$0")/.." && pwd)"
M="${1:-$R/mirror}"
if [ ! -d "$M/clarks-garage.com" ]; then
  mkdir -p "$M"
  ( cd "$M" && wget --recursive --level=8 --page-requisites --wait=1 --random-wait \
      --domains=clarks-garage.com,www.clarks-garage.com --span-hosts \
      --reject-regex='(phpBB2|sitemeter|mailto:|\?)' -e robots=off --no-verbose -o wget.log \
      https://clarks-garage.com/ https://clarks-garage.com/home2.htm \
      https://clarks-garage.com/shop-manual/repair-procedure-index4.htm \
      https://clarks-garage.com/repair-facilities/north-america-menu.htm \
      https://clarks-garage.com/shop-manual/support.htm https://clarks-garage.com/webrev.htm || true )
fi
# The site's index links many pages via http://www..., which a recursive mirror can miss.
# Fetch any shop-manual page or PDF named in app.js that is still missing.
grep -o '"[A-Za-z0-9_-]*\.\(htm\|pdf\)"' "$R/app.js" | tr -d '"' | sort -u | while read -r f; do
  [ -f "$M/clarks-garage.com/shop-manual/$f" ] || [ -f "$M/clarks-garage.com/$f" ] || echo "https://clarks-garage.com/shop-manual/$f"
done > "$M/missing.txt"
if [ -s "$M/missing.txt" ]; then
  ( cd "$M" && wget --recursive --level=2 --page-requisites -nc --wait=1 --random-wait --domains=clarks-garage.com \
      --reject-regex='(phpBB2|sitemeter|mailto:|\?|pdf-manual)' -e robots=off --no-verbose -o wget2.log -i missing.txt || true )
fi
python3 "$R/tools/build_content.py" "$M" "$R"
python3 "$R/tools/make_shells.py" "$R"
python3 "$R/tools/make_sw.py" "$R"
