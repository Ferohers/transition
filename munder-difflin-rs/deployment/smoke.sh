#!/bin/sh
set -eu

compose_dir=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
cd "$compose_dir"
compose() { docker compose "$@"; }

compose config --quiet
compose up -d --wait --pull never app
address=$(compose port app 3110)
case "$address" in
  127.0.0.1:*) base="http://$address" ;;
  *) echo "The app port must be on loopback: $address" >&2; exit 1 ;;
esac
test "$(compose ps --services --filter status=running)" = app
curl -fsS "$base/health" >/dev/null
html=$(curl -fsS "$base/")
bundle=$(printf '%s\n' "$html" | sed -n 's@.*type="module"[^>]*src="\(\./assets/[^\"]*\.js\)".*@\1@p')
test -n "$bundle"
printf 'Checking frontend bundle %s\n' "$bundle"
compose exec -T app sh -eu -c 'test -r "$MD_WEB_DIR/$1" || { ls -ld "$MD_WEB_DIR/assets" "$MD_WEB_DIR/$1"; exit 1; }' sh "$bundle"
curl -fsS "$base/${bundle#./}" >/dev/null
bridge=$(curl -fsS "$base/cth-web.js")
test -n "$bridge"

bad_host=$(curl -sS -o /dev/null -w '%{http_code}' -H 'Host: outside.invalid' "$base/health")
test "$bad_host" = 403
bad_origin=$(curl -sS -o /dev/null -w '%{http_code}' -H 'Origin: https://outside.invalid' "$base/health")
test "$bad_origin" = 403

compose exec -T app sh -eu -c '
  test "$(uname -m)" = x86_64
  test "$(id -u)" = 10001
  test -w "$HOME/workspace"
  test -w "$HOME/.local/share"
  test -x "$MD_RESOURCES_DIR/simulation-presets"
  uv --version
  git --version
  opencode --version
  agy --version
  mempalace --help >/dev/null
  test ! "$(command -v node)"
  uv tool list | grep -F "mempalace v3.3.5"
'

curl -fsS "$base/api/v1/tools/status" | python3 -c '
import json, sys
rows = {row["id"]: row for row in json.load(sys.stdin)}
for tool in ("git", "uv", "mempalace", "engine:opencode", "engine:antigravity"):
    assert rows[tool]["found"], tool
    print(tool, rows[tool]["path"])
assert not rows["node"]["found"] and not rows["node"]["essential"]
'
