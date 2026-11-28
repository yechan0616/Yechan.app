#!/usr/bin/env bash
# Opens one issue per LABEL while FAILED=1, closes it on recovery. Needs GH_TOKEN, GH_REPO, LABEL, TITLE, FAILED.
# Uses the REST API with curl + python3 so it also runs on self-hosted runners without the gh CLI.
set -euo pipefail

api() {
  curl -fsS -H "Authorization: Bearer $GH_TOKEN" -H 'Accept: application/vnd.github+json' \
    "https://api.github.com/repos/$GH_REPO$1" "${@:2}"
}

open=$(api "/issues?labels=$LABEL&state=open&per_page=1" |
  python3 -c 'import json, sys; d = json.load(sys.stdin); print(d[0]["number"] if d else "")')
now=$(TZ=Asia/Seoul date '+%Y-%m-%d %H:%M KST')
run="$GITHUB_SERVER_URL/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID"

if [ "$FAILED" = 1 ]; then
  if [ -z "$open" ]; then
    BODY=$(printf '@yechan0616 Check failed at %s.\n\n```\n%s\n```\n\nRun: %s' "$now" "$(cat report.txt)" "$run")
    export BODY
    api /issues -X POST -d "$(python3 -c 'import json, os; print(json.dumps({"title": os.environ["TITLE"], "body": os.environ["BODY"], "labels": [os.environ["LABEL"]]}))')" >/dev/null
    echo "Opened issue: $TITLE"
  fi
  exit 1
elif [ -n "$open" ]; then
  BODY=$(printf 'Recovered at %s.\n\n```\n%s\n```' "$now" "$(cat report.txt)")
  export BODY
  api "/issues/$open/comments" -X POST -d "$(python3 -c 'import json, os; print(json.dumps({"body": os.environ["BODY"]}))')" >/dev/null
  api "/issues/$open" -X PATCH -d '{"state":"closed","state_reason":"completed"}' >/dev/null
  echo "Closed issue #$open"
fi
