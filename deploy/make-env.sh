#!/bin/sh
# Create deploy/.env with fresh random secrets (once per server).   sh deploy/make-env.sh http://<host>:8232 [port]
# Never overwrites an existing file: the database password must stay the same as the one the database was created with.
set -eu
cd "$(dirname "$0")"
URL="${1:?usage: sh deploy/make-env.sh <public-url, no trailing slash> [port]}"
PORT="${2:-8232}"
[ -e .env ] && { echo "deploy/.env already exists: not overwriting"; exit 1; }
rnd() { od -An -tx1 -N"$1" /dev/urandom | tr -d ' \n'; }
DBPW=$(rnd 24)
umask 077
cat > .env <<EOF
# DemoCentral production settings (generated $(date +%Y-%m-%d)). Keep private; never commit.
DEMOCENTRAL_PORT=$PORT
DB_PASSWORD=$DBPW
DATABASE_URL=postgres://democentral:$DBPW@db:5432/democentral
PAYLOAD_SECRET=$(rnd 32)
CRON_SECRET=$(rnd 32)
PREVIEW_SECRET=$(rnd 32)
NEXT_PUBLIC_SERVER_URL=$URL
EOF
chmod 600 .env
echo "wrote deploy/.env (port $PORT, url $URL)"
