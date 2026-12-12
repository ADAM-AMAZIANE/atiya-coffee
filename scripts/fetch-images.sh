#!/usr/bin/env bash
# Downloads the Atiya Coffee photography into public/img/.
# The git repo keeps only code — the photos are fetched from the live site.
set -euo pipefail

BASE_URL="${1:-https://atiya-coffee-t1tu.zai-ai.site}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MANIFEST="$ROOT/img-manifest.txt"
DEST="$ROOT/public/img"

mkdir -p "$DEST"
while IFS= read -r f; do
  [ -z "$f" ] && continue
  if [ -f "$DEST/$f" ]; then
    echo "have  $f"
  else
    echo "fetch $f"
    curl -fsSL "$BASE_URL/img/$f" -o "$DEST/$f"
  fi
done < "$MANIFEST"

echo "Done — $(ls -1 "$DEST" | wc -l) files in public/img/"
