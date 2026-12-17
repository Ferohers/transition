//! Exercise the workflow CLI and launcher without any Docker daemon or accounts.
#![cfg(unix)]

use std::{fs, os::unix::fs::PermissionsExt, process::Command};

#[test]
fn deployment_smoke_requires_an_explicit_disposable_fixture_for_writes() {
    // Stop at the first operation after config validation, before any network access.
    let dir = std::env::temp_dir().join(format!("office-smoke-test-{}", std::process::id()));
    fs::create_dir(&dir).unwrap();
    std::os::unix::fs::symlink("/usr/bin/dirname", dir.join("dirname")).unwrap();
    let docker = dir.join("docker");
    fs::write(
        &docker,
        r#"#!/bin/sh
case "$*" in
    "compose config --quiet") exit 0 ;;
    "compose port app 3110") exit 41 ;;
    "compose up -d --wait --pull never app") exit 42 ;;
    *) exit 43 ;;
esac
"#,
    )
    .unwrap();
    fs::set_permissions(docker, fs::Permissions::from_mode(0o700)).unwrap();
    let smoke = |args: &[&str], fixture: bool| {
        let mut command = Command::new("/bin/sh");
        command
            .env_clear()
            .env("PATH", &dir)
            .arg(concat!(
                env!("CARGO_MANIFEST_DIR"),
                "/../../deployment/smoke.sh"
            ))
            .args(args);
        if fixture {
            command
                .env("COMPOSE_PROJECT_NAME", "remote-ai-ci")
                .env("RUNNER_TEMP", &dir)
                .env("MD_OFFICE_HOME", dir.join("office-home"))
                .env("MD_IMAGE", "duman-office:ci")
                .env("MD_HOST_PORT", "13110");
        }
        command.output().unwrap().status.code().unwrap()
    };
    assert_eq!(smoke(&[], false), 41);
    assert_eq!(smoke(&["--read-only"], true), 41);
    assert_eq!(smoke(&["--fixture"], false), 2);
    assert_eq!(smoke(&["--fixture", "--read-only"], true), 2);
    assert_eq!(smoke(&["--fixture"], true), 42);
    fs::remove_dir_all(dir).unwrap();
}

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
    "pull ghcr.io/ferohers/duman-office:sha-$TEST_REV") ;;
    "image inspect --format {{.Id}} ghcr.io/ferohers/duman-office:sha-$TEST_REV") echo "$TEST_ID" ;;
    "image inspect --format "*"$TEST_ID") echo "$TEST_REV" ;;
    "image inspect $TEST_ID")
        printf '[{"Id":"%s","Os":"linux","Architecture":"amd64","Config":{"Labels":{"org.opencontainers.image.revision":"%s"}}}]\n' "$TEST_ID" "$TEST_REV"
        ;;
    "run --pull never --network none --read-only "*"--detach "*)
        test "${ENDURANCE:-}" = yes || exit 5
        case "$*" in
            *"--entrypoint /usr/bin/timeout "*" $TEST_ID -s KILL 86390s /opt/uv/tools/mempalace/bin/python -B -u /opt/coordination_soak.py --image --hours 23.98") echo bounded ;;
            *) exit 8 ;;
        esac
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
    let mut endurance = Command::new("/bin/sh");
    endurance
        .env_clear()
        .env("PATH", &dir)
        .env("TEST_ID", &image)
        .env("TEST_REV", &revision)
        .env("ENDURANCE", "yes")
        .arg(concat!(
            env!("CARGO_MANIFEST_DIR"),
            "/../../deployment/coordination-soak.sh"
        ))
        .arg(&revision);
    let blocked = endurance.env("DRILL_EXIT", "1").output().unwrap();
    assert!(!blocked.status.success());
    assert!(!String::from_utf8_lossy(&blocked.stdout).contains("bounded"));
    let started = endurance.env("DRILL_EXIT", "0").output().unwrap();
    assert!(started.status.success());
    assert!(String::from_utf8_lossy(&started.stdout).contains("bounded"));
    fs::remove_dir_all(dir).unwrap();
}
