#!/bin/sh
# DemoCentral: build and (re)start the production stack. Run from anywhere:   sh deploy/build.sh [--seed]
#
#  1. starts the private Postgres (deploy/docker-compose.yml, service "db")
#  2. installs dependencies and runs `next build` inside a throw-away node container that is CAPPED
#     (2 CPUs, 3 GB RAM) so the build never starves other projects on a shared server. It joins the stack's
#     private network because the build reads the CMS (and applies pending database migrations).
#  3. packages the standalone output into the small runtime image and (re)starts the app
#  4. --seed: imports the demos from src/data/demos.ts (safe to repeat: existing demos are skipped)
set -eu
cd "$(dirname "$0")/.."
COMPOSE="docker compose -f deploy/docker-compose.yml"
NODE_IMAGE="node:22-alpine"
PNPM="corepack pnpm@10.34.9"   # pinned: package.json allows pnpm 9-11 and its build settings need pnpm 10
NET="democentral_internal"

[ -f deploy/.env ] || { echo "deploy/.env missing: run  sh deploy/make-env.sh <public-url>  first"; exit 1; }

echo "==> database"
$COMPOSE up -d db
i=0; until [ "$(docker inspect -f '{{.State.Health.Status}}' democentral-db)" = healthy ]; do
  i=$((i+1)); [ $i -gt 60 ] && { echo "database did not become healthy"; exit 1; }; sleep 2; done

run_node() {   # run a command in the capped build container, as the current user, on the private network
  docker run --rm --name democentral-build --cpus 2 --memory 3g --network "$NET" \
    --user "$(id -u):$(id -g)" -e HOME=/tmp -e COREPACK_HOME=/tmp/corepack -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
    -e NEXT_TELEMETRY_DISABLED=1 --env-file deploy/.env -v "$PWD":/app -w /app "$NODE_IMAGE" sh -c "$1"
}

echo "==> install + build (capped: 2 CPUs, 3 GB)"
# Migrations run once, before the build: `next build` collects page data in parallel workers, and each would
# otherwise try to apply the same pending migration at the same moment (duplicate-type errors on a fresh database).
run_node "$PNPM install --frozen-lockfile && NODE_ENV=production $PNPM payload migrate && NODE_ENV=production $PNPM build"

echo "==> runtime image + start"
$COMPOSE up -d --build app

if [ "${1:-}" = "--seed" ]; then
  echo "==> importing demos"
  run_node "NODE_ENV=production $PNPM seed:demos"
fi

i=0; until [ "$(docker inspect -f '{{.State.Health.Status}}' democentral)" = healthy ]; do
  i=$((i+1)); [ $i -gt 45 ] && { echo "app not healthy yet: docker logs democentral"; exit 1; }; sleep 2; done
docker ps --filter name=^democentral --format '{{.Names}}  {{.Status}}  {{.Ports}}'
echo "done"
