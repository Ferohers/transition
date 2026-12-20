#!/bin/sh
set -eu

export MD_BROWSER_CLI="${MD_BROWSER_CLI:-/usr/local/bin/md-server}"
export MD_BROWSER_AGENT=browser-smoke
export MD_BROWSER_FLOOR="${MD_BROWSER_FLOOR:-$HOME/workspace}"
MD_BROWSER_DATA=$(mktemp -d)
export MD_BROWSER_DATA

step=setup
opened=0
fixture_pid=
isolation_project=
cleanup() {
  result=$?
  if [ "$result" -ne 0 ]; then
    printf 'Managed browser failed during %s (exit %s).\n' "$step" "$result" >&2
  fi
  if [ "$opened" -eq 1 ]; then
    browse close || true
  fi
  if [ -n "$isolation_project" ]; then
    (cd "$isolation_project" && browse close) || true
    rmdir "$isolation_project" || true
  fi
  if [ -n "$fixture_pid" ]; then
    kill "$fixture_pid" 2>/dev/null || true
    wait "$fixture_pid" 2>/dev/null || true
  fi
  rm -rf "$MD_BROWSER_DATA"
}
trap cleanup EXIT
browse() { "$MD_BROWSER_CLI" browse "$@"; }

project="$MD_BROWSER_FLOOR/hive/projects/browser-smoke-test"
mkdir -p "$project"
printf '{"harnessHome":"%s"}\n' "$MD_BROWSER_FLOOR" > "$MD_BROWSER_DATA/config.json"
cd "$project"

if [ "$(uname -s)" = Linux ]; then
  step=font-coverage
  for language in ja zh-cn zh-tw; do
    fonts=$(fc-list ":lang=$language" family)
    if [ -z "$fonts" ]; then
      printf 'Fontconfig found no fonts for %s.\n' "$language" >&2
      exit 1
    fi
  done
fi

step=help
browse help
step=fixture
node - "$MD_BROWSER_DATA/fixture-port" <<'JS' &
const http = require('node:http');
const fs = require('node:fs');
const server = http.createServer((request, response) => {
  response.setHeader('Content-Type', 'text/html; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  if (request.url === '/') {
    response.end(`<title>Office browser test</title><h1>Office browser test</h1>
      <a href="/login">Sign in for the test</a><script>
      if (${JSON.stringify(/^en-US\b/i.test(request.headers['accept-language'] || ''))} &&
          navigator.language === 'en-US' &&
          Intl.DateTimeFormat().resolvedOptions().timeZone === 'Europe/Istanbul' &&
          new Date().getTimezoneOffset() === -180 &&
          matchMedia('(prefers-color-scheme: light)').matches &&
          innerWidth === 1920 && innerHeight === 1080 && devicePixelRatio === 1) {
        document.body.dataset.defaults = 'verified';
      }
      </script>`);
  } else if (request.url === '/download') {
    response.setHeader('Content-Type', 'application/octet-stream');
    response.setHeader('Content-Disposition', 'attachment; filename="fixture.txt"');
    response.end('office download fixture');
  } else if (request.url === '/login') {
    response.setHeader('Set-Cookie', 'office_smoke=1; Path=/; Max-Age=600; HttpOnly');
    response.end(`<title>Test login</title><h1>Test login</h1>
      <script>localStorage.setItem('office_smoke', '1'); location.replace('/account');</script>`);
  } else {
    const signedIn = /(?:^|; )office_smoke=1(?:;|$)/.test(request.headers.cookie || '');
    response.end(`<title>Test account</title><h1>Test account</h1><a href="/download" download>Get fixture</a><script>
      document.body.dataset.login = ${signedIn} && localStorage.getItem('office_smoke') === '1'
        ? 'remembered' : 'signed-out';
      </script>`);
  }
});
server.listen(0, '127.0.0.1', () => fs.writeFileSync(process.argv[2], String(server.address().port)));
JS
fixture_pid=$!
attempt=0
until [ -s "$MD_BROWSER_DATA/fixture-port" ]; do
  attempt=$((attempt + 1))
  test "$attempt" -lt 10
  sleep 1
done
MD_BROWSER_SMOKE_LOOPBACK_PORT="$(cat "$MD_BROWSER_DATA/fixture-port")"
export MD_BROWSER_SMOKE_LOOPBACK_PORT
base="http://127.0.0.1:$MD_BROWSER_SMOKE_LOOPBACK_PORT"
step=open
opened=1
browse open "$base/"
browse wait '[data-defaults="verified"]'
step=snapshot
snapshot=$(browse snapshot)
printf '%s\n' "$snapshot"
step=click
ref=$(printf '%s\n' "$snapshot" | sed -nE '/link "Sign in for the test"/s/.*\[ref=(e[0-9]+)\].*/@\1/p' | head -n 1)
if [ -z "$ref" ]; then
  echo 'The snapshot has no sign-in link with an element reference.' >&2
  exit 1
fi
browse click "$ref"

step=login-restore
browse wait '[data-login="remembered"]'
test "$(browse get url)" = "$base/account"
browse close
browse open "$base/account"
browse wait '[data-login="remembered"]'
step=project-isolation
isolation_project=$(mktemp -d "$MD_BROWSER_FLOOR/hive/projects/browser-smoke-isolation.XXXXXXXX")
(
  cd "$isolation_project"
  browse open "$base/account"
  browse wait '[data-login="signed-out"]'
  browse close
)
rmdir "$isolation_project"
isolation_project=
step=private-browser-files
scratch="$MD_BROWSER_FLOOR/hive/agents/browser-smoke/tmp"
browse screenshot "$scratch/check.png"
test -s "$scratch/check.png"
if browse screenshot "$MD_BROWSER_FLOOR/hive/agents/other/tmp/check.png" 2>/dev/null; then
  echo 'Unexpected cross-agent screenshot' >&2
  exit 1
fi
ref=$(browse snapshot | sed -nE '/link "Get fixture"/s/.*\[ref=(e[0-9]+)\].*/@\1/p' | head -n 1)
test -n "$ref"
browse download "$ref" fixture.txt
test "$(cat "$scratch/fixture.txt")" = "office download fixture"
if browse download "$ref" fixture.txt 2>/dev/null; then
  echo 'Unexpected download overwrite' >&2
  exit 1
fi
rm -f "$scratch/check.png" "$scratch/fixture.txt"
step=screenshot
browse screenshot browser-proof.jpg
node - browser-proof.jpg <<'JS'
const assert = require('node:assert/strict');
const data = require('node:fs').readFileSync(process.argv[2]);
assert.equal(data.readUInt16BE(0), 0xffd8, 'Expected a JPEG screenshot');
let offset = 2;
while (offset + 9 < data.length && data[offset] === 0xff) {
  const marker = data[offset + 1];
  if ([0xc0, 0xc1, 0xc2].includes(marker)) {
    assert.equal(data.readUInt16BE(offset + 5), 1080);
    assert.equal(data.readUInt16BE(offset + 7), 1920);
    process.exit(0);
  }
  offset += 2 + data.readUInt16BE(offset + 2);
}
assert.fail('JPEG has no supported frame header');
JS
step=close
browse close
opened=0
echo 'Managed browser smoke test passed.'
