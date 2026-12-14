#!/bin/sh
set -eu

usage() {
  printf '%s\n' "Usage: sh update-image.sh registry/office:sha-<40-character-commit>" >&2
  exit 2
}

[ "$#" -eq 1 ] || usage
case "$1" in
  *:sha-*) revision=${1##*:sha-} ;;
  *) usage ;;
esac
[ "${#revision}" -eq 40 ] || usage
case "$revision" in *[!0-9a-f]*) usage ;; esac

compose_dir=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
cd "$compose_dir"
export MD_IMAGE="$1"
docker compose config --quiet
docker compose pull app
docker compose up -d --wait --pull never app
printf 'Office healthy on %s\n' "$MD_IMAGE"
