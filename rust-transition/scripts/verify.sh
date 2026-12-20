#!/bin/sh
# Source checks for developers and both hosted pipelines. No image or deployment.
set -eu
cd "$(dirname "$0")/.."
mode=${1-dev}
case "$#:$mode" in
    0:dev|1:dev|1:rust|1:web|1:browser|1:release|1:ci-web|1:ci-rust|1:ci-browser) ;;
    *) echo "Usage: scripts/verify.sh [web|rust|browser|dev|release]" >&2; exit 2 ;;
esac

started=$(date +%s)
case "$mode" in
    ci-web) (cd web && npm ci) ;;
    ci-browser)
        (cd web && npm ci && npx playwright install --with-deps --only-shell chromium)
        exec python3 scripts/browser_smoke.py ;;
esac
echo "Running Office $mode checks"
if [ "$mode" = browser ]; then
    cargo build --locked -p md-server
    exec python3 scripts/browser_smoke.py
fi
# Offline checks must not ask an installed provider to authenticate.
if [ "$mode" != web ] && [ "$mode" != ci-web ]; then
    providers=$(mktemp -d)
    trap 'rm -f "$providers/agy" "$providers/opencode"; rmdir "$providers"' EXIT
    ln -s /usr/bin/false "$providers/agy"
    ln -s /usr/bin/false "$providers/opencode"
    export PATH="$providers:$PATH"
fi
if [ "$mode" = dev ] || [ "$mode" = rust ]; then
    cargo test --locked --workspace --lib -- --test-threads=4
elif [ "$mode" = release ] || [ "$mode" = ci-rust ]; then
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

if [ "$mode" != rust ] && [ "$mode" != ci-rust ]; then
    web_checks
fi
if [ "$mode" = release ] || [ "$mode" = ci-web ]; then
    python3 -B scripts/test_ci.py
fi

if [ "$mode" = release ]; then
    # The locked workspace run above already exercised the drill's Rust cases.
    python3 scripts/coordination_soak.py --cycles 1 --process-only
fi
echo "Office $mode checks passed in $(($(date +%s) - started))s. Source checks only."
