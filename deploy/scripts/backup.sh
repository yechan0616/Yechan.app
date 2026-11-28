#!/usr/bin/env bash
# Daily backup: pg_dump (custom format) + media volume tarball.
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

"${COMPOSE[@]}" exec -T postgres pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc > "$TARGET/db.dump"

docker run --rm \
  -v yechan_media:/data:ro \
  -v "$TARGET":/backup \
  alpine:3.22 tar -czf /backup/media.tgz -C /data .

find "$BACKUP_DIR" -mindepth 1 -maxdepth 1 -type d -mtime +"$KEEP_DAYS" -exec rm -rf {} +

echo "Backup saved to $TARGET"
