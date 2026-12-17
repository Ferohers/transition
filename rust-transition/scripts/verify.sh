#!/bin/sh
# Local checks only. Image publication and deployment are separate operations.
set -eu
cd "$(dirname "$0")/.."
mode=${1-dev}
case "$#:$mode" in
    0:dev|1:dev|1:rust|1:web|1:release) ;;
    *) echo "Usage: scripts/verify.sh [web|rust|dev|release]" >&2; exit 2 ;;
esac

started=$(date +%s)
echo "Running Office $mode checks"
if [ "$mode" = dev ] || [ "$mode" = rust ]; then
    cargo test --locked --workspace --lib -- --test-threads=4
elif [ "$mode" = release ]; then
    cargo test --locked --workspace -- --test-threads=4
    cargo clippy --locked --workspace --all-targets -- -D warnings
    cargo build --locked -p md-server
fi

# Newer Node versions expose localStorage even outside the browser.
# Use the web fixtures' own storage and leave the developer's storage alone.
web_checks() (
    cd web
    if node -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 25 ? 0 : 1)'; then
        export NODE_OPTIONS="${NODE_OPTIONS:-} --no-experimental-webstorage"
    fi
    npm run check
)

if [ "$mode" != rust ]; then web_checks; fi

if [ "$mode" = release ]; then
    # The locked workspace run above already exercised the drill's Rust cases.
    python3 scripts/coordination_soak.py --cycles 1 --process-only
fi
echo "Office $mode checks passed in $(($(date +%s) - started))s. No image or deployment requested."
