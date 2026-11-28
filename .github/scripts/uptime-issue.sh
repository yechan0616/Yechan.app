#!/usr/bin/env bash
# Opens one issue per LABEL while FAILED=1, closes it on recovery. Needs GH_TOKEN, GH_REPO, LABEL, TITLE, FAILED.
set -euo pipefail

open=$(gh issue list --label "$LABEL" --state open --json number --jq '.[0].number // empty')
now=$(TZ=Asia/Seoul date '+%Y-%m-%d %H:%M KST')
run="$GITHUB_SERVER_URL/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID"

if [ "$FAILED" = 1 ]; then
  if [ -z "$open" ]; then
    gh issue create --label "$LABEL" --title "$TITLE" \
      --body "$(printf '@yechan0616 Check failed at %s.\n\n```\n%s\n```\n\nRun: %s' "$now" "$(cat report.txt)" "$run")"
  fi
  exit 1
elif [ -n "$open" ]; then
  gh issue close "$open" --comment "$(printf 'Recovered at %s.\n\n```\n%s\n```' "$now" "$(cat report.txt)")"
fi
