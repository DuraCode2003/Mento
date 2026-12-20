#!/usr/bin/env bash
# Runs the migration and access checks on a temporary PostgreSQL cluster (14 or newer).
# It never touches an existing database.
set -euo pipefail
cd "$(dirname "$0")/../.."
dir=$(mktemp -d /tmp/mento-db.XXXXXX)
trap 'pg_ctl -D "$dir/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$dir"' EXIT
initdb -D "$dir/data" -U postgres --auth=trust >/dev/null
pg_ctl -D "$dir/data" -o "-c listen_addresses='' -k $dir" -w -l "$dir/log" start >/dev/null
run() { psql -h "$dir" -U postgres -q -v ON_ERROR_STOP=1 "$@"; }
run -f tests/db/stub.sql
for f in supabase/migrations/*.sql; do run -f "$f"; done
run -t -A -f tests/db/checks.sql 2>&1 | grep -E 'ok:|FAILED|ERROR|PASSED'
