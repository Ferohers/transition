#!/bin/sh
# Run only a published revision. The production Compose project is never opened.
set -eu
revision=$1
case "$revision" in
    *[!0-9a-f]*|'') echo "Expected a full Git commit" >&2; exit 2 ;;
esac
[ "${#revision}" -eq 40 ] || exit 2
script=$(cd "$(dirname "$0")/../scripts" && pwd)/coordination_soak.py
test -r "$script"
image="ghcr.io/ferohers/duman-office:sha-$revision"
name="office-soak-$(printf '%.12s' "$revision")"
docker pull "$image"
actual=$(docker image inspect --format '{{index .Config.Labels "org.opencontainers.image.revision"}}' "$image")
[ "$actual" = "$revision" ] || { echo "Image revision mismatch" >&2; exit 1; }

drill() {
    docker run --pull never --network none --read-only \
        --tmpfs /tmp:rw,noexec,nosuid,nodev,size=256m,mode=1777 \
        --cap-drop ALL --security-opt no-new-privileges --pids-limit 160 \
        --memory 768m --cpus 1 --no-healthcheck --log-opt max-size=5m --log-opt max-file=2 \
        --mount "type=bind,src=$script,dst=/opt/coordination_soak.py,readonly" \
        --entrypoint /opt/uv/tools/mempalace/bin/python "$@"
}
drill --rm "$image" -B -u /opt/coordination_soak.py --image --cycles 3
drill --detach --name "$name" "$image" -B -u /opt/coordination_soak.py --image --hours 24
printf 'Monitor with docker logs --tail 10 %s\n' "$name"
