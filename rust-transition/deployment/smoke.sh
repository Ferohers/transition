#!/bin/sh
set -eu

case "$#:${1:-}" in
  0:|1:--read-only) read_only=1 ;;
  1:--fixture)
    # Never let the write and recreate checks inherit the live Compose defaults.
    if [ "${COMPOSE_PROJECT_NAME:-}" != remote-ai-ci ] || [ -z "${RUNNER_TEMP:-}" ] ||
       [ "${MD_OFFICE_HOME:-}" != "$RUNNER_TEMP/office-home" ] ||
       [ "${MD_IMAGE:-}" != duman-office:ci ] || [ "${MD_HOST_PORT:-}" != 13110 ]; then
      echo 'The fixture requires the disposable image workflow project, home, image and port.' >&2
      exit 2
    fi
    read_only=0 ;;
  *) printf 'Usage: %s [--read-only|--fixture]\n' "$0" >&2; exit 2 ;;
esac

compose_dir=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
cd "$compose_dir"
compose() { docker compose "$@"; }
loopback_base() {
  address=$(compose port app 3110)
  case "$address" in
    127.0.0.1:*) printf 'http://%s\n' "$address" ;;
    *) echo "The app port must be on loopback: $address" >&2; return 1 ;;
  esac
}

check_ready() {
  curl -fsS --max-time 5 "$base/health" >/dev/null
  curl -fsS --retry 8 --retry-delay 1 --max-time 5 "$base/ready" >/dev/null
}

compose config --quiet
if [ "$read_only" -eq 0 ]; then
  compose up -d --wait --pull never app
fi
base=$(loopback_base)
if [ "$read_only" -eq 1 ]; then
  test "$(compose ps --services --filter status=running app)" = app
else
  test "$(compose ps --services --filter status=running)" = app
fi
check_ready
html=$(curl -fsS "$base/")
bundle=$(printf '%s\n' "$html" | sed -n 's@.*type="module"[^>]*src="\(/office-static/[^/"]*/assets/[^"]*\)".*@\1@p')
if [ -z "$bundle" ]; then
  # Newer releases preload the UI and import it once the roster is ready.
  # Check the actual entry module and its matching preload in the same release.
  entry=$(printf '%s\n' "$html" | sed -n 's@.*type="module"[^>]*src="\(/office-static/[^/"]*/src/app\.js\)".*@\1@p')
  test -n "$entry"
  loader=$(curl -fsS "$base$entry")
  asset=$(printf '%s\n' "$loader" | sed -n "s@.*import('\.\./\(assets/[A-Za-z0-9_-]*\.js\)').*@\1@p")
  test -n "$asset"
  bundle="${entry%/src/app.js}/$asset"
  printf '%s\n' "$html" | grep -F 'rel="modulepreload"' | grep -Fq "href=\"$bundle\""
  curl -fsSI "$base$entry" | grep -qi '^cache-control: public, max-age=31536000, immutable'
fi
case "$bundle" in
  *\?*|*\#*|'') echo "Invalid frontend module URL: $bundle" >&2; exit 1 ;;
esac
printf 'Checking frontend bundle %s\n' "$bundle"
bundle_file=${bundle##*/}
compose exec -T app sh -eu -c 'test -r "$MD_WEB_DIR/assets/$1" || { ls -ld "$MD_WEB_DIR/assets" "$MD_WEB_DIR/assets/$1"; exit 1; }' sh "$bundle_file"
curl -fsS "$base$bundle" >/dev/null
bridge=$(printf '%s\n' "$html" | sed -n 's@.*src="\(/office-static/[^/"]*/cth-web\.js\)".*@\1@p')
test -n "$bridge"
for path in / "$bridge"; do
  headers=$(curl -fsSI "$base$path")
  printf '%s\n' "$headers" | grep -qi '^cache-control: no-store'
done
test -n "$(curl -fsS "$base$bridge")"
curl -fsSI "$base$bundle" | grep -qi '^cache-control: public, max-age=31536000, immutable'

for mod in /src/app.js /src/capability-catalog.js /src/provider-registry.js; do
  curl -fsS "$base$mod" >/dev/null
done

if [ "$read_only" -eq 1 ]; then
  curl -fsS --max-time 10 "$base/api/v1/startup" | python3 -c '
import json, sys
snapshot = json.load(sys.stdin)
assert isinstance(snapshot["config"], dict)
assert snapshot["roster"] is None or isinstance(snapshot["roster"], dict)
'
  curl -fsS --max-time 10 "$base/api/v1/diagnostics/flow" | python3 -c '
import json, sys
flow = json.load(sys.stdin)
assert flow["ok"] and flow["nodes"]
print("Office flow:", flow["overall"])
'
  curl -fsS --max-time 10 "$base/api/v1/diagnostics/blockers" | python3 -c '
import json, sys
blockers = json.load(sys.stdin)
assert blockers["ok"] and isinstance(blockers["blockers"], list)
print("Office blockers:", len(blockers["blockers"]))
'
  exit 0
fi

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
  test -x "$MD_RESOURCES_DIR/role-skills"
  test -r "$MD_WEB_DIR/src/app.js"
  test -r "$MD_WEB_DIR/src/capability-catalog.js"
  uv --version
  git --version
  node --version
  npm --version
  npx --version
  uvx --version
  test -x /usr/local/bin/opencode
  test ! -L /usr/local/bin/opencode
  test ! -d /usr/local/lib/node_modules/@opencode
  agy --version
  file --version
  for unused in codex claude claude-code opencode2 grok corepack pnpm yarn cargo rustc chromium obscura; do
    if command -v "$unused" >/dev/null 2>&1; then
      printf "Unexpected executable in the runtime image: %s\n" "$unused" >&2
      exit 1
    fi
  done
  agent-browser --version
  firefox --version
  mempalace --help >/dev/null
  uv tool list | grep -F "mempalace v3.3.5"
'

# A successful version check can hide a root-owned scratch directory.
# Exercise curl's output path without relying on an external website.
compose exec -T app sh -eu -s <<'OPENCODE'
test "$(id -u)" = 10001
opencode --version
python3 -c 'import json, pathlib, tempfile; print("Office Python runtime available")'
if [ "$(stat -c '%u:%a' /tmp/opencode)" != "10001:700" ]; then
  echo 'Expected a private /tmp/opencode owned by office (UID 10001).' >&2
  exit 1
fi
probe=$(mktemp -d /tmp/opencode/office-smoke.XXXXXX)
trap 'rm -f "$probe/download"; rmdir "$probe"' EXIT
curl -fsS file:///etc/hostname -o "$probe/download"
cmp /etc/hostname "$probe/download"
echo 'OpenCode scratch download and read-back passed as office.'
OPENCODE

curl -fsS "$base/api/v1/tools/status" | python3 -c '
import json, sys
rows = {row["id"]: row for row in json.load(sys.stdin)}
for tool in ("git", "uv", "node", "mempalace", "engine:opencode", "engine:antigravity"):
    assert rows[tool]["found"], tool
    print(tool, rows[tool]["path"])
'

curl -fsS "$base/api/v1/providers" | python3 -c '
import json, sys
payload = json.load(sys.stdin)
ids = {item["id"] for item in payload["capabilities"]}
assert ids == {"opencode", "antigravity"}, ids
print("office engines", sorted(ids))
'

python3 - "$base" <<'PY'
import json
import sys
import time
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

base = sys.argv[1]
pty = "pty-linux-smoke"

def request(path, body=None):
    req = Request(base + "/api/v1/" + path,
                  data=None if body is None else json.dumps(body).encode(),
                  headers={"Content-Type": "application/json", "Origin": base})
    with urlopen(req, timeout=5) as response:
        return json.load(response)

def expect_tail(*markers):
    end = time.monotonic() + 5
    while time.monotonic() < end:
        tail = request(f"pty/{pty}/tail")["tail"]
        if all(marker in tail for marker in markers):
            return
        time.sleep(0.1)
    raise AssertionError((markers, tail))

def success(result):
    assert result["ok"], result

fixture = {
    "id": pty, "cwd": "/home/office/workspace", "command": "bash", "provider": "opencode",
    "args": ["--noprofile", "--norc", "-c",
             """stty -echo; printf 'ready\n'; IFS= read -r line; printf 'received:<%s>\n' "$line"; stty size; sleep 5"""],
}
for removed_engine in ("codex", "claude"):
    result = request("pty/spawn", {**fixture, "provider": removed_engine})
    assert not result["ok"] and "Unsupported office engine" in result["error"], result
success(request("pty/spawn", fixture))
try:
    expect_tail("ready")
    success(request("pty/resize", {"id": pty, "cols": 137, "rows": 42}))
    success(request("pty/write", {"id": pty, "data": "typed on Linux\r"}))
    expect_tail("received:<typed on Linux>", "42 137")
finally:
    success(request("pty/kill", {"id": pty}))
assert all(row["id"] != pty for row in request("pty/list"))
print("Linux PTY input, resize, and cleanup passed")


def fetch(path, *, data=None, method=None, headers=None):
    req = Request(base + path, data=data, method=method, headers=headers or {})
    try:
        response = urlopen(req, timeout=5)
    except HTTPError as exc:
        response = exc
    with response:
        return response.status, response.headers, response.read()


proof = b"Linux share proof\n"
status, headers, body = fetch(
    "/api/v1/share/upload?" + urlencode({"name": "linux-smoke.txt"}),
    data=proof,
    headers={"Content-Type": "application/octet-stream", "Origin": base},
)
assert status == 200, (status, body)
share = json.loads(body)
success(share)
assert headers.get("Cache-Control") == "no-store"
share_id = share["share"]["id"]
download_path = "/share/" + share_id
try:
    assert fetch(download_path)[0] == 401
    form = {"Content-Type": "application/x-www-form-urlencoded"}
    status, _, body = fetch(download_path, data=b"password=incorrect", headers=form)
    assert status == 401 and b"Incorrect share password" in body
    status, headers, body = fetch(
        download_path, data=urlencode({"password": share["password"]}).encode(), headers=form,
    )
    assert status == 200 and body == proof
    assert headers.get("Content-Disposition", "").startswith("attachment;")
finally:
    status, _, body = fetch("/api/v1/share/" + share_id, method="DELETE")
    assert status == 200
    success(json.loads(body))
assert fetch(download_path, headers={"Accept": "text/html"})[0] == 404
print("Linux password-protected sharing and revocation passed")

status, headers, body = fetch(
    "/api/v1/sign-in/antigravity/00000000-0000-4000-8000-000000000000",
)
assert status == 200 and json.loads(body)["phase"] == "expired"
assert headers.get("Cache-Control") == "no-store"
assert not request("control/gate-tool", {"agentId": "linux-smoke", "tool": "shell", "on": True})["ok"]
print("Linux sign-in expiry and tool-control readiness passed")

status, _, body = fetch("/api/v1/diagnostics/blockers")
assert status == 200 and json.loads(body)["ok"] is True
status, _, body = fetch("/api/v1/workspaces/managed")
managed = json.loads(body)
assert status == 200 and (managed.get("ok") is True or managed.get("error") == "Set up a workspace first."), managed
assert fetch("/api/v1/ask-me/feed")[0] == 404
print("Linux blockers, managed workspaces, and closed Muse feed passed")
PY


if [ "${MD_SMOKE_RECREATE:-0}" = 1 ]; then
  # The image workflow supplies a fresh mounted home. Stage one fixture in each
  # relevant directory so recreation checks the mounts rather than the image.
  proof_id="md-recreate-$$"
  compose exec -T app sh -eu -c '
    mkdir -p "$HOME/.agents/skills" "$HOME/workspace"
    printf "%s\n" "$1" > "$HOME/.agents/skills/.$1"
    printf "%s\n" "$1" > "$HOME/workspace/.$1"
  ' sh "$proof_id"
  before=$(compose ps -q app)
  compose up -d --wait --pull never --force-recreate app
  after=$(compose ps -q app)
  test -n "$after" && test "$before" != "$after"
  base=$(loopback_base)
  check_ready
  compose exec -T app sh -eu -c '
    test "$(cat "$HOME/.agents/skills/.$1")" = "$1"
    test "$(cat "$HOME/workspace/.$1")" = "$1"
    rm "$HOME/.agents/skills/.$1" "$HOME/workspace/.$1"
  ' sh "$proof_id"
  printf '%s\n' "Mounted skill and project data survived container replacement"
fi
