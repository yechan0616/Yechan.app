#!/usr/bin/env bash
# Daily backup: pg_dump (custom format) + media volume tarball, then optional off-server sync and Forgejo upload.
set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-/srv/yechan-backups}"
KEEP_DAYS="${KEEP_DAYS:-14}"

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
COMPOSE=(docker compose -f "$ROOT/deploy/compose.yml")
STAMP="$(date +%Y-%m-%d_%H%M)"
TARGET="$BACKUP_DIR/$STAMP"

set -a
# shellcheck source=/dev/null
. "$ROOT/deploy/.env"
set +a

mkdir -p "$TARGET"
trap 'rm -rf "$TARGET"' ERR

"${COMPOSE[@]}" exec -T postgres pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc > "$TARGET/db.dump"

docker run --rm \
  -v yechan_media:/data:ro \
  -v "$TARGET":/backup \
  alpine:3.22 tar -czf /backup/media.tgz -C /data .

# Keep the local copy even if off-server steps fail
trap - ERR

find "$BACKUP_DIR" -mindepth 1 -maxdepth 1 -type d -mtime +"$KEEP_DAYS" -exec rm -rf {} +

if [ -n "${BACKUP_REMOTE:-}" ]; then
  rsync -a --delete --exclude backup.log \
    -e "ssh -i ${BACKUP_SSH_KEY:-$HOME/.ssh/backup_remote} -o BatchMode=yes" \
    "$BACKUP_DIR/" "$BACKUP_REMOTE"
  echo "Synced to $BACKUP_REMOTE"
fi

if [ -n "${BACKUP_FORGEJO_URL:-}" ]; then
  API="$BACKUP_FORGEJO_URL/api"
  OWNER="$BACKUP_FORGEJO_OWNER"
  PACKAGE="${BACKUP_FORGEJO_PACKAGE:-yechan-backup}"
  AUTH=(-H "Authorization: token $BACKUP_FORGEJO_TOKEN")
  VERSION="$(basename "$TARGET")"

  for file in "$TARGET"/*; do
    curl -fsS "${AUTH[@]}" --upload-file "$file" \
      "$API/packages/$OWNER/generic/$PACKAGE/$VERSION/$(basename "$file")"
  done

  cutoff="$(date -d "-$KEEP_DAYS days" +%Y-%m-%d)"
  curl -fsS "${AUTH[@]}" "$API/v1/packages/$OWNER?type=generic&q=$PACKAGE&limit=50" |
    python3 -c 'import json, sys; [print(p["version"]) for p in json.load(sys.stdin) if p["name"] == sys.argv[1] and p["version"][:10] < sys.argv[2]]' "$PACKAGE" "$cutoff" |
    while read -r old; do
      curl -fsS "${AUTH[@]}" -X DELETE "$API/v1/packages/$OWNER/generic/$PACKAGE/$old"
      echo "Removed $PACKAGE $old from Forgejo"
    done
  echo "Uploaded $VERSION to Forgejo"
fi

echo "Backup saved to $TARGET"
