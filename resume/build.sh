#!/usr/bin/env bash
# Prints resume/resume.html to public/resume.pdf with headless Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
profile="$(mktemp -d)"
trap 'rm -rf "$profile"' EXIT

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --user-data-dir="$profile" \
  --print-to-pdf="$PWD/public/resume.pdf" \
  "file://$PWD/resume/resume.html" 2>/dev/null

echo "Wrote public/resume.pdf"
