#!/usr/bin/env bash
# Pull latest images, run migrations, then restart. Stops on the first failure.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
COMPOSE=(docker compose -f "$ROOT/deploy/compose.yml")

cd "$ROOT"
git pull --ff-only

"${COMPOSE[@]}" pull
"${COMPOSE[@]}" up -d postgres
"${COMPOSE[@]}" run --rm --no-deps studio pnpm migrate
"${COMPOSE[@]}" up -d --remove-orphans
"${COMPOSE[@]}" ps
