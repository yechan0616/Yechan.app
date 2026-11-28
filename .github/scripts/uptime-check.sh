#!/usr/bin/env bash
# Usage: uptime-check.sh "<url> <expected code>"... Writes report.txt, fails if any URL fails 3 times.
set -uo pipefail

failed=0
: > report.txt
for target in "$@"; do
  read -r url expected <<< "$target"
  for attempt in 1 2 3; do
    code=$(curl -s -o /dev/null -m 15 -w '%{http_code}' "$url") || code=000
    [ "$code" = "$expected" ] && break
    [ "$attempt" -lt 3 ] && sleep 20
  done
  if [ "$code" = "$expected" ]; then
    echo "ok   $url $code" | tee -a report.txt
  else
    echo "FAIL $url $code (expected $expected)" | tee -a report.txt
    failed=1
  fi
done

echo "failed=$failed" >> "$GITHUB_OUTPUT"
