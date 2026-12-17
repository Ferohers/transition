#!/bin/sh
# A check uses only a cached image ID. Endurance is a separate explicit request.
set -eu
script=$(cd "$(dirname "$0")/../scripts" && pwd)/coordination_soak.py
test -r "$script"

python=/opt/uv/tools/mempalace/bin/python
drill() {
    entry=$1
    shift
    docker run --pull never --network none --read-only \
        --tmpfs /tmp:rw,noexec,nosuid,nodev,size=256m,mode=1777 \
        --cap-drop ALL --security-opt no-new-privileges --pids-limit 160 \
        --memory 768m --cpus 1 --no-healthcheck --log-opt max-size=5m --log-opt max-file=2 \
        --mount "type=bind,src=$script,dst=/opt/coordination_soak.py,readonly" \
        --entrypoint "$entry" "$@"
}

check() {
    case "$1" in sha256:*) digest=${1#sha256:} ;; *) exit 2 ;; esac
    case "$digest" in *[!0-9a-f]*) exit 2 ;; esac
    [ "${#digest}" -eq 64 ] || exit 2
    drill "$python" --rm "$1" -B -u /opt/coordination_soak.py --image --cycles 3
}

if [ "${1:-}" = --check-only ]; then
    [ "$#" -eq 2 ] || exit 2
    check "$2"
    exit 0
fi

[ "$#" -eq 1 ] || exit 2
revision=$1
case "$revision" in
    *[!0-9a-f]*|'') echo "Expected a full Git commit" >&2; exit 2 ;;
esac
[ "${#revision}" -eq 40 ] || exit 2
image="ghcr.io/ferohers/duman-office:sha-$revision"
name="office-soak-$(printf '%.12s' "$revision")"
docker pull "$image"
id=$(docker image inspect --format '{{.Id}}' "$image")
actual=$(docker image inspect --format '{{index .Config.Labels "org.opencontainers.image.revision"}}' "$id")
[ "$actual" = "$revision" ] || { echo "Image revision mismatch" >&2; exit 1; }

check "$id"
# Leave 62 seconds for the last restart and totals. A hung drill must still
# stop inside 24 hours, and a timeout must never count as a successful run.
drill /usr/bin/timeout --detach --name "$name" "$id" -s KILL 86390s \
    "$python" -B -u /opt/coordination_soak.py --image --hours 23.98
printf 'Monitor with docker logs --tail 10 %s\n' "$name"
