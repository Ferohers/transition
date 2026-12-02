#!/bin/sh
set -eu

if [ "$#" -ne 2 ]; then
  printf '%s\n' "Usage: sh staging-cycle.sh <cached-old-image> <cached-new-image>" >&2
  exit 2
fi
old=$1
new=$2
old_id=$(docker image inspect --format '{{.Id}}' "$old")
new_id=$(docker image inspect --format '{{.Id}}' "$new")
test "$old_id" != "$new_id"

stage=$(mktemp -d)
name="md-stage-$(basename "$stage" | tr -cd '[:alnum:]')"
seed="$stage/office-home"
cleanup() {
  docker rm -f "$name" >/dev/null 2>&1 || true
  if [ -d "$seed" ]; then
    docker run --rm --pull never --user 0 --entrypoint /bin/sh \
      --mount "type=bind,source=$seed,target=/data" "$new" \
      -c 'chown -R "$1:$2" /data' sh "$(id -u)" "$(id -g)" >/dev/null 2>&1 || true
  fi
  rm -rf "$stage"
}
trap cleanup EXIT
mkdir "$seed"
docker run --rm --pull never --user 0 --entrypoint /bin/sh \
  --mount "type=bind,source=$seed,target=/data" "$new" \
  -c 'mkdir -p /data/workspace /data/.agents/skills /data/.local/share && chown -R 10001:10001 /data'

start() {
  image=$1
  docker run -d --pull never --name "$name" \
    -e MD_BIND_ADDR=0.0.0.0 -e MD_MOUNTED_HOME=/home/office \
    --mount "type=bind,source=$seed,target=/home/office" \
    -p 127.0.0.1::3110 "$image" >/dev/null
  base="http://$(docker port "$name" 3110/tcp)"
  i=0
  until curl -fsS --max-time 2 "$base/health" >/dev/null 2>&1; do
    i=$((i + 1))
    if [ "$i" -ge 30 ]; then
      docker logs --tail 25 "$name" >&2
      return 1
    fi
    sleep 1
  done
  curl -fsS --max-time 5 "$base/" >/dev/null
  printf '%s\n' "Healthy: $image"
}

start "$old"
docker exec "$name" sh -eu -c '
  printf "%s\n" "project data from old image" > "$HOME/workspace/upgrade-probe"
  skill="$HOME/.agents/skills/upgrade-probe"
  mkdir "$skill"
  printf "%s\n" "---" "name: upgrade-probe" "description: Staging skill fixture." "---" "" \
    "skill data from old image" > "$skill/SKILL.md"
'
docker rm -f "$name" >/dev/null

start "$new"
docker exec "$name" sh -eu -c '
  skill="$HOME/.agents/skills/upgrade-probe/SKILL.md"
  test "$(cat "$HOME/workspace/upgrade-probe")" = "project data from old image"
  test "$(tail -n 1 "$skill")" = "skill data from old image"
  printf "%s\n" "project data from new image" >> "$HOME/workspace/upgrade-probe"
  printf "%s\n" "skill data from new image" >> "$skill"
  opencode --version
  agy --version
'
curl -fsS --max-time 5 "$base/api/v1/skills/local" | python3 -c '
import json, sys
skill = next(item for item in json.load(sys.stdin) if item["id"] == "shared:upgrade-probe")
assert skill["version"], skill
print("Mounted skill recognized with revision", skill["version"])
'
docker rm -f "$name" >/dev/null

start "$old"
docker exec "$name" sh -eu -c '
  test "$(tail -n 1 "$HOME/workspace/upgrade-probe")" = "project data from new image"
  test "$(tail -n 1 "$HOME/.agents/skills/upgrade-probe/SKILL.md")" = "skill data from new image"
'
printf '%s\n' "Upgrade and rollback preserved the mounted project and skill data."
