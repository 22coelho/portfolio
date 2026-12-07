#!/usr/bin/env bash
# Render scripts/og-card.html to public/og.png at 1200×630.
# Override the browser binary with CHROME=/path/to/chrome if needed.
set -euo pipefail

cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

if [ ! -x "$CHROME" ]; then
  echo "Chrome not found at: $CHROME" >&2
  echo "Set CHROME=/path/to/chrome and retry." >&2
  exit 1
fi

"$CHROME" \
  --headless=new \
  --disable-gpu \
  --hide-scrollbars \
  --force-device-scale-factor=1 \
  --window-size=1200,630 \
  --screenshot="$(pwd)/public/og.png" \
  "file://$(pwd)/scripts/og-card.html" 2>/dev/null

echo "Wrote public/og.png"
