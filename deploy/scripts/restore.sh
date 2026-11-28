#!/usr/bin/env bash
# Restore a backup made by backup.sh: ./restore.sh 2026-11-28_0400
set -euo pipefail

if [ $# -ne 1 ]; then
  echo "Usage: $0 <backup-folder-name>" >&2
  exit 1
fi

BACKUP_DIR="${BACKUP_DIR:-/srv/yechan-backups}"
SOURCE="$BACKUP_DIR/$1"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
COMPOSE=(docker compose -f "$ROOT/deploy/compose.yml")

[ -f "$SOURCE/db.dump" ] || { echo "No db.dump in $SOURCE" >&2; exit 1; }

set -a
# shellcheck source=/dev/null
. "$ROOT/deploy/.env"
set +a

read -r -p "This replaces the current database and media with $1. Type 'restore' to continue: " answer
[ "$answer" = "restore" ] || { echo "Cancelled."; exit 1; }

"${COMPOSE[@]}" stop web studio

"${COMPOSE[@]}" exec -T postgres pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" \
  --clean --if-exists --no-owner < "$SOURCE/db.dump"

if [ -f "$SOURCE/media.tgz" ]; then
  docker run --rm \
    -v yechan_media:/data \
    -v "$SOURCE":/backup:ro \
    alpine:3.22 sh -c 'rm -rf /data/* && tar -xzf /backup/media.tgz -C /data'
fi

"${COMPOSE[@]}" up -d
echo "Restored $1"
