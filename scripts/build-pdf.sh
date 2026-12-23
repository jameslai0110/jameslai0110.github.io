#!/usr/bin/env bash
# Builds the public PDFs (pdf/) and, if contact.local.js exists,
# the private PDFs with email and phone (private/, git-ignored).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT="${PORT:-8799}"
BASE="http://127.0.0.1:$PORT"

cd "$ROOT"

python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SERVER_PID=$!
PROFILE="$(mktemp -d)"
trap 'kill "$SERVER_PID" 2>/dev/null; wait "$SERVER_PID" 2>/dev/null || true; rm -rf "$PROFILE"' EXIT

for _ in $(seq 1 50); do
  curl -sf "$BASE/" >/dev/null && break
  sleep 0.1
done

print_pdf() {
  local url="$1" out="$2"
  "$CHROME" --headless=new --disable-gpu --user-data-dir="$PROFILE" \
    --no-pdf-header-footer --virtual-time-budget=5000 \
    --print-to-pdf="$out" "$url" >/dev/null 2>&1
  echo "wrote ${out#"$ROOT"/}"
}

mkdir -p pdf
for lang in en zh; do
  print_pdf "$BASE/?lang=$lang" "$ROOT/pdf/resume-$lang.pdf"
done

if [ -f contact.local.js ]; then
  mkdir -p private
  for lang in en zh; do
    print_pdf "$BASE/?lang=$lang&private=1" "$ROOT/private/resume-$lang.pdf"
  done
else
  echo "contact.local.js not found; skipped private PDFs"
fi
