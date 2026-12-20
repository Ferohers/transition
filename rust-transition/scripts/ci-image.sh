#!/usr/bin/env bash
# Shared hosted image steps. Logins and artifact transport belong to the CI provider.
set -euo pipefail
cd "$(dirname "$0")/.."

fail() { echo "$*" >&2; exit 1; }
[[ ${GITHUB_ACTIONS:-} == true || ${TF_BUILD:-} == [Tt]rue ]] || fail "Hosted CI only"
[[ ${RUNNER_TEMP:-} == /* && -d $RUNNER_TEMP && $RUNNER_TEMP != / ]] || fail "Missing CI scratch directory"
[[ ${REVISION:-} =~ ^[0-9a-f]{40}$ ]] || fail "Expected a full Git revision"
export MD_IMAGE=duman-office:ci MD_HOST_PORT=13110 COMPOSE_PROJECT_NAME=remote-ai-ci
export MD_OFFICE_HOME="$RUNNER_TEMP/office-home" MD_SMOKE_RECREATE=1
report="$RUNNER_TEMP/office-release.json"
built="$RUNNER_TEMP/built-id"

compose() { docker compose -f deployment/compose.yaml "$@"; }
verify() {
    local id=$1
    shift
    [[ $id =~ ^sha256:[0-9a-f]{64}$ ]] || fail "Missing immutable image ID"
    cargo run --locked -p md-release -- "$REVISION" "$id" "$@" > "$report.tmp"
    mv "$report.tmp" "$report"
}
publish() {
    docker tag "$tested" "$IMAGE_REPOSITORY:$1"
    docker push "$IMAGE_REPOSITORY:$1"
}

case "$1" in
    build)
        # Use a fresh client config only for public base images.
        export DOCKER_CONFIG
        DOCKER_CONFIG=$(mktemp -d "$RUNNER_TEMP/office-build.XXXXXXXX")
        docker build --platform linux/amd64 \
            --label "org.opencontainers.image.source=${IMAGE_SOURCE:?}" \
            --label "org.opencontainers.image.revision=$REVISION" \
            --tag "$MD_IMAGE" .
        docker image inspect --format '{{.Id}}' "$MD_IMAGE" > "$built"
        ;;
    smoke)
        sudo install -d -m 0700 -o 10001 -g 10001 "$MD_OFFICE_HOME" "$MD_OFFICE_HOME/workspace"
        sh deployment/smoke.sh --fixture
        compose exec -T app node --input-type=module < deployment/provider-smoke.mjs
        compose exec -T app sh -eu < deployment/browser-smoke.sh
        sudo install -m 0644 "$MD_OFFICE_HOME/workspace/hive/projects/browser-smoke-test/browser-proof.jpg" \
            "$RUNNER_TEMP/browser-proof.jpg"
        ;;
    ui)
        # Only successful full source coverage of this exact revision permits package mode.
        export OFFICE_SMOKE_SUITE=full
        if [[ ${SOURCE_TESTED_REVISION:-} == "$REVISION" ]]; then
            export OFFICE_SMOKE_SUITE=package
        fi
        echo "Office UI suite: $OFFICE_SMOKE_SUITE"
        cd web
        npx playwright install --with-deps --only-shell chromium
        OFFICE_SMOKE_URL="http://127.0.0.1:$MD_HOST_PORT" \
            OFFICE_SMOKE_WORKSPACE=/home/office/workspace npm run smoke
        ;;
    verify)
        rm -f "$report"
        container=$(compose ps -q app)
        tested=$(docker container inspect --format '{{.Image}}' "$container")
        [[ $tested == "$(<"$built")" ]] || fail "Smoke container differs from built image"
        verify "$tested"
        ;;
    verify-promotion)
        rm -f "$report"
        ref="${IMAGE_REPOSITORY:?}:sha-$REVISION"
        docker pull "$ref"
        pulled=$(docker image inspect --format '{{.Id}}' "$ref")
        prior="$RUNNER_TEMP/prior/office-release.json"
        if [[ -s $prior ]]; then
            verify "$pulled" "$prior"
        elif [[ ${GITHUB_ACTIONS:-} == true && ${LEGACY_BUILD:-} == true ]]; then
            echo "Legacy build without a report. Checking revision, platform and drill." >&2
            verify "$pulled"
        else
            fail "Missing prior Office release report"
        fi
        ;;
    publish|promote)
        tested=$(jq -er --arg rev "$REVISION" '
            select(.candidate.revision == $rev) | .candidate.image_id
            | select(test("^sha256:[0-9a-f]{64}$"))' "$report")
        if [[ $1 == publish ]]; then
            [[ $tested == "$(<"$built")" ]] || fail "Release report differs from built image"
            publish "sha-$REVISION"
        fi
        publish latest
        if [[ $1 == publish && ${IS_DEFAULT_BRANCH:-} == true ]]; then publish amd64; fi
        ;;
    logs) compose logs app ;;
    *) fail "Unknown image step" ;;
esac
