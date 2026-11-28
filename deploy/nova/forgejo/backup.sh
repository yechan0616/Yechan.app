#!/usr/bin/env bash
# Daily Forgejo backup: forgejo dump (repos, config, db) + pg_dump, then optional off-server sync.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
COMPOSE=(docker compose -f "$ROOT/compose.yml")

set -a
# shellcheck source=/dev/null
. "$ROOT/.env"
set +a

BACKUP_DIR="${BACKUP_DIR:-/srv/backups/forgejo}"
KEEP_DAYS="${KEEP_DAYS:-14}"
TARGET="$BACKUP_DIR/$(date +%Y-%m-%d_%H%M)"

mkdir -p "$TARGET"
trap 'rm -rf "$TARGET"' ERR

"${COMPOSE[@]}" exec -T forgejo forgejo dump --type tar.gz --file - --skip-log > "$TARGET/forgejo-dump.tgz"
"${COMPOSE[@]}" exec -T postgres pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc > "$TARGET/db.dump"

find "$BACKUP_DIR" -mindepth 1 -maxdepth 1 -type d -mtime +"$KEEP_DAYS" -exec rm -rf {} +

if [ -n "${BACKUP_REMOTE:-}" ]; then
  rsync -a --delete --exclude backup.log \
    -e "ssh -i ${BACKUP_SSH_KEY:-$HOME/.ssh/backup_remote} -o BatchMode=yes" \
    "$BACKUP_DIR/" "$BACKUP_REMOTE"
  echo "Synced to $BACKUP_REMOTE"
fi

echo "Backup saved to $TARGET"
