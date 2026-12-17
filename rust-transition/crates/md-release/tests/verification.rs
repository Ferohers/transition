//! Exercise the workflow CLI and launcher without any Docker daemon or accounts.
#![cfg(unix)]

use std::{fs, os::unix::fs::PermissionsExt, process::Command};

#[test]
fn check_only_never_pulls_or_starts_endurance_and_requires_a_successful_exit() {
    let dir = std::env::temp_dir().join(format!("office-release-test-{}", std::process::id()));
    fs::create_dir(&dir).unwrap();
    for tool in ["sh", "dirname"] {
        std::os::unix::fs::symlink(
            if tool == "sh" {
                "/bin/sh"
            } else {
                "/usr/bin/dirname"
            },
            dir.join(tool),
        )
        .unwrap();
    }
    let docker = dir.join("docker");
    fs::write(&docker, r#"#!/bin/sh
set -eu
case "$*" in
    "image inspect $TEST_ID")
        printf '[{"Id":"%s","Os":"linux","Architecture":"amd64","Config":{"Labels":{"org.opencontainers.image.revision":"%s"}}}]\n' "$TEST_ID" "$TEST_REV"
        ;;
    "run --pull never --network none --read-only "*)
        case "$*" in *--detach*|*--publish*) exit 5 ;; esac
        case "$*" in *" --rm $TEST_ID -B -u /opt/coordination_soak.py --image --cycles 3") ;; *) exit 6 ;; esac
        printf '%s\n' '{"finished":1,"cycles":3,"handoffs":9,"restarts":1,"lost":0,"duplicates":0}'
        exit "$DRILL_EXIT"
        ;;
    *) exit 7 ;;
esac
"#).unwrap();
    fs::set_permissions(docker, fs::Permissions::from_mode(0o700)).unwrap();
    let revision = "1".repeat(40);
    let image = format!("sha256:{}", "2".repeat(64));
    let mut command = Command::new(env!("CARGO_BIN_EXE_md-release"));
    command
        .env_clear()
        .env("PATH", &dir)
        .env("TEST_ID", &image)
        .env("TEST_REV", &revision)
        .args([&revision, &image]);
    let first = command.env("DRILL_EXIT", "0").output().unwrap();
    assert!(
        first.status.success(),
        "{}",
        String::from_utf8_lossy(&first.stderr)
    );
    let report = dir.join("prior.json");
    fs::write(&report, first.stdout).unwrap();
    let second = command.arg(&report).output().unwrap();
    assert!(second.status.success());
    let failed = command.env("DRILL_EXIT", "1").output().unwrap();
    assert!(!failed.status.success());
    assert!(failed.stdout.is_empty());
    fs::remove_dir_all(dir).unwrap();
}
