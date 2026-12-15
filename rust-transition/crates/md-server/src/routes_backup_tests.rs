use super::{BackupTree, copy_dir_filtered};
use std::fs;

#[test]
fn copy_dir_filtered_skips_codex_runtime_bloat_but_keeps_project_files() {
    let root = std::env::temp_dir().join(format!("md-backup-filter-{}", uuid::Uuid::new_v4()));
    let hive = root.join("hive");
    let codex_home = hive.join("agents/designer-1/codex-home");
    fs::create_dir_all(codex_home.join("packages/app-server-daemon")).unwrap();
    fs::create_dir_all(codex_home.join("plugins/cache")).unwrap();
    fs::create_dir_all(codex_home.join("cache")).unwrap();
    fs::create_dir_all(codex_home.join("skills/s1")).unwrap();
    fs::create_dir_all(hive.join("projects/site/packages")).unwrap();
    fs::create_dir_all(hive.join("projects/site/agents/node_modules")).unwrap();
    fs::create_dir_all(hive.join("agents/designer-1/.opencode/npm-cache")).unwrap();

    fs::write(codex_home.join("packages/app-server-daemon/bin"), b"big").unwrap();
    fs::write(codex_home.join("plugins/cache/item"), b"big").unwrap();
    fs::write(codex_home.join("cache/tmp"), b"big").unwrap();
    fs::write(codex_home.join("logs_2.sqlite-wal"), b"log").unwrap();
    fs::write(codex_home.join("auth.json"), b"test credential").unwrap();
    fs::write(
        hive.join("projects/site/agents/node_modules/fixture"),
        b"project data",
    )
    .unwrap();
    fs::write(codex_home.join("config.toml"), b"model = \"gpt\"").unwrap();
    fs::write(codex_home.join("skills/s1/SKILL.md"), b"skill").unwrap();
    fs::write(hive.join("projects/site/packages/kept.txt"), b"ok").unwrap();

    let dst = root.join("dst");
    copy_dir_filtered(&hive, &dst, &[], true, BackupTree::Hive).unwrap();

    assert!(!dst.join("agents/designer-1/codex-home/packages").exists());
    assert!(!dst.join("agents/designer-1/codex-home/plugins").exists());
    assert!(!dst.join("agents/designer-1/codex-home/cache").exists());
    assert!(
        !dst.join("agents/designer-1/codex-home/logs_2.sqlite-wal")
            .exists()
    );
    assert!(!dst.join("agents/designer-1/codex-home/auth.json").exists());
    assert!(!dst.join("agents/designer-1/.opencode/npm-cache").exists());
    assert!(
        dst.join("projects/site/agents/node_modules/fixture")
            .is_file()
    );
    assert!(
        dst.join("agents/designer-1/codex-home/config.toml")
            .is_file()
    );
    assert!(
        dst.join("agents/designer-1/codex-home/skills/s1/SKILL.md")
            .is_file()
    );
    assert!(dst.join("projects/site/packages/kept.txt").is_file());

    let _ = fs::remove_dir_all(&root);
}
