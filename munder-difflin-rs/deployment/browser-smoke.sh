#!/bin/sh
set -eu

export MD_BROWSER_CLI=/usr/local/bin/md-server
export MD_BROWSER_AGENT=browser-smoke
export MD_BROWSER_FLOOR="$HOME/workspace"
MD_BROWSER_DATA=$(mktemp -d)
export MD_BROWSER_DATA

step=setup
opened=0
cleanup() {
  result=$?
  if [ "$result" -ne 0 ]; then
    printf 'Managed browser failed during %s (exit %s).\n' "$step" "$result" >&2
  fi
  if [ "$opened" -eq 1 ]; then
    browse close || true
  fi
  rm -rf "$MD_BROWSER_DATA"
}
trap cleanup EXIT
browse() { "$MD_BROWSER_CLI" browse "$@"; }

project="$MD_BROWSER_FLOOR/hive/projects/browser-smoke-test"
mkdir -p "$project"
printf '{"harnessHome":"%s"}\n' "$MD_BROWSER_FLOOR" > "$MD_BROWSER_DATA/config.json"
cd "$project"

step=font-coverage
for language in ja zh-cn zh-tw; do
  fonts=$(fc-list ":lang=$language" family)
  if [ -z "$fonts" ]; then
    printf 'Fontconfig found no fonts for %s.\n' "$language" >&2
    exit 1
  fi
done

step=help
browse help
step=open
opened=1
browse open https://example.com/
step=snapshot
snapshot=$(browse snapshot)
printf '%s\n' "$snapshot"
step=click
ref=$(printf '%s\n' "$snapshot" | sed -nE '/link "[^"]*Learn [Mm]ore[^"]*"/s/.*\[ref=(e[0-9]+)\].*/@\1/p' | head -n 1)
if [ -z "$ref" ]; then
  echo 'The snapshot has no Learn more link with an element reference.' >&2
  exit 1
fi
browse click "$ref"

step=navigation
attempt=0
while :; do
  url=$(browse get url)
  case "$url" in
    https://example.com|https://example.com/) ;;
    https://*) break ;;
    *) printf 'Unexpected destination URL: %s\n' "$url" >&2; exit 1 ;;
  esac
  attempt=$((attempt + 1))
  if [ "$attempt" -ge 10 ]; then
    echo 'The page did not navigate after clicking Learn more.' >&2
    exit 1
  fi
  sleep 1
done
browse wait h1
title=$(browse get title)
test -n "$title"
printf 'Title: %s\nURL: %s\n' "$title" "$url"
step=screenshot
browse screenshot browser-proof.png
test -s browser-proof.png
ls -l "$project/browser-proof.png"
step=close
browse close
opened=0
echo 'Managed browser smoke test passed.'
