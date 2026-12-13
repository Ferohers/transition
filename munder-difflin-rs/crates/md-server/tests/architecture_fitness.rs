//! Architectural fitness tests enforcing the canonical Munder Difflin invariants.
//!
//! These guardrails prevent regressions back into legacy providers, static poisoning,
//! weakened shell/sandbox defenses, or unbounded single-file bloat.

use md_core::config::HarnessConfig;
use md_core::domain::ProviderKind;
use md_hive::control::ControlRegistry;
use md_providers::adapter::{ProviderRegistry, infer_provider_from_command};
use md_providers::sandbox::{SandboxPolicy, render_seatbelt_profile};
use serde_json::{Value, json};
use std::collections::HashMap;
use std::fs;
use std::path::{Path, PathBuf};

fn workspace_root() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .and_then(|p| p.parent())
        .expect("md-server crate must live at crates/md-server")
        .to_path_buf()
}

fn collect_files(dir: &Path, out: &mut Vec<PathBuf>) {
    let Ok(entries) = fs::read_dir(dir) else {
        return;
    };
    for entry in entries.flatten() {
        let path = entry.path();
        if path.is_dir() {
            collect_files(&path, out);
        } else {
            out.push(path);
        }
    }
}

#[test]
fn only_opencode_and_antigravity_providers_are_supported() {
    let registry = ProviderRegistry::probe_installed(|_| None);
    let ids: Vec<String> = registry
        .all_capabilities()
        .into_iter()
        .map(|c| c.id.to_string())
        .collect();
    assert_eq!(ids, vec!["opencode", "antigravity"]);

    assert_eq!(ProviderKind::parse("opencode"), Some(ProviderKind::OpenCode));
    assert_eq!(
        ProviderKind::parse("antigravity"),
        Some(ProviderKind::Antigravity)
    );
    assert_eq!(ProviderKind::parse("agy"), Some(ProviderKind::Antigravity));

    for removed in ["claude", "codex", "gemini", "qwen", "grok", "kimi", "pi"] {
        assert_eq!(
            ProviderKind::parse(removed),
            None,
            "removed legacy provider `{removed}` must never parse"
        );
        assert_eq!(
            infer_provider_from_command(removed),
            None,
            "removed legacy CLI `{removed}` must never infer a provider"
        );
    }
}

#[test]
fn default_config_keeps_mcp_defaults_empty() {
    let cfg = HarnessConfig::default();
    let mcp_defaults = cfg
        .extra
        .get("mcpDefaults")
        .and_then(|v| v.as_object())
        .map(|m| m.len())
        .unwrap_or(0);
    assert_eq!(
        mcp_defaults, 0,
        "mcpDefaults must stay empty so workers only receive requested MCPs"
    );
}

#[test]
fn no_static_poisoning_in_templates_skills_and_runtime_sources() {
    let root = workspace_root();

    // 1. Deleted playwright role-skill must stay deleted.
    assert!(
        !root.join("resources/role-skills/playwright").exists(),
        "resources/role-skills/playwright must remain deleted"
    );

    // 2. No .claude/skills paths in bundled skills.
    let mut skill_files = Vec::new();
    collect_files(&root.join("resources/skills"), &mut skill_files);
    assert!(!skill_files.is_empty(), "expected bundled skills");
    for file in skill_files {
        let Ok(text) = fs::read_to_string(&file) else {
            continue;
        };
        assert!(
            !text.contains(".claude/skills"),
            "bundled skill {} still references legacy .claude/skills",
            file.display()
        );
    }

    // 3. Agent templates: only opencode/antigravity profiles, no playwright/chrome-devtools MCPs,
    //    and no nested agy-image-production on antigravity profiles.
    let mut template_files = Vec::new();
    collect_files(&root.join("resources/agent-templates"), &mut template_files);
    let templates: Vec<PathBuf> = template_files
        .into_iter()
        .filter(|p| p.to_string_lossy().ends_with(".agent.json"))
        .collect();
    assert!(!templates.is_empty(), "expected agent templates");

    for tpl in templates {
        let raw = fs::read_to_string(&tpl).expect("read template");
        let doc: Value = serde_json::from_str(&raw).expect("parse template JSON");
        assert!(
            !raw.contains("\"playwright\"") && !raw.contains("\"chrome-devtools\""),
            "template {} still embeds removed browser MCP",
            tpl.display()
        );
        if let Some(profiles) = doc.get("profiles").and_then(|v| v.as_object()) {
            for key in profiles.keys() {
                assert!(
                    key == "opencode" || key == "antigravity",
                    "template {} contains unsupported profile `{key}`",
                    tpl.display()
                );
            }
            if let Some(agy) = profiles.get("antigravity") {
                let agy_str = agy.to_string();
                assert!(
                    !agy_str.contains("agy-image-production"),
                    "template {} attaches nested agy-image-production to native antigravity profile",
                    tpl.display()
                );
            }
        }
    }

    // 4. Runtime Rust sources must never spoof chromiumAvailable.
    let mut rust_files = Vec::new();
    collect_files(&root.join("crates/md-server/src"), &mut rust_files);
    for file in rust_files {
        let name = file.file_name().and_then(|n| n.to_str()).unwrap_or("");
        if name.ends_with("_tests.rs") {
            continue;
        }
        let Ok(text) = fs::read_to_string(&file) else {
            continue;
        };
        assert!(
            !text.contains("chromiumAvailable"),
            "runtime source {} must not spoof chromiumAvailable",
            file.display()
        );
    }
}

#[test]
fn security_guards_block_indirect_deletes_and_order_sandbox_denies_last() {
    let mut ctrl = ControlRegistry::new();
    ctrl.enable_tool_controls("worker");
    assert!(ctrl.tool_mode("worker", "mcp", "block"));

    let blocked_commands = [
        "find ./brandkit -type f -exec rm -f {} +",
        "find ./brandkit -delete",
        "find ./brandkit -print0 | xargs -0 rm -rf",
        "python3 -c 'import shutil; shutil.rmtree(\"./brandkit\")'",
        "node -e 'require(\"fs\").rmSync(\"./brandkit\", { recursive: true })'",
        "git clean -fdx",
        "rsync -a --delete /tmp/empty/ ./brandkit/",
    ];
    for cmd in blocked_commands {
        let decision = ctrl.invocation_decision("worker", "bash", Some(&json!({ "command": cmd })));
        assert!(
            decision.deny,
            "indirect delete command must be blocked: {cmd}"
        );
    }

    let read_only = ctrl.invocation_decision(
        "worker",
        "bash",
        Some(&json!({ "command": "rg 'shutil.rmtree' crates/" })),
    );
    assert!(
        !read_only.deny,
        "read-only grep/rg search mentioning rmtree must remain allowed"
    );

    let mcp_call = ctrl.invocation_decision("worker", "mcp__canva__create", None);
    assert!(mcp_call.deny, "mcp tool group off must deny mcp__* calls");

    let policy = SandboxPolicy {
        writable_roots: vec![PathBuf::from("/tmp/md-workspace"), PathBuf::from("/tmp")],
        protected_paths: vec![PathBuf::from("/tmp/md-workspace/brandkit")],
        denied_read_paths: vec![],
    };
    let seatbelt = render_seatbelt_profile(&policy);
    let allow_idx = seatbelt
        .find("(allow file-write* (subpath \"/tmp/md-workspace\"))")
        .expect("workspace allow rule");
    let deny_idx = seatbelt
        .find("(deny file-write* (subpath \"/tmp/md-workspace/brandkit\"))")
        .expect("protected deny rule");
    assert!(
        deny_idx > allow_idx,
        "Seatbelt must emit protected-path deny LAST so it overrides workspace write allow"
    );
}

#[test]
fn rust_source_file_size_ratchet_prevents_god_file_bloat() {
    let root = workspace_root();
    // Ratchet caps for existing >1000-LOC files so they can only shrink, never bloat further.
    let legacy_caps: HashMap<&str, usize> = HashMap::from([
        ("crates/md-server/src/routes_hive_orchestration.rs", 2300),
        ("crates/md-server/src/routes_diagnostics.rs", 1700),
        ("crates/md-server/src/hive_spawn_hire.rs", 1675),
        ("crates/md-db/src/lib.rs", 1600),
        ("crates/md-server/src/hive_bootstrap.rs", 1500),
        ("crates/md-server/src/worker_lifecycle.rs", 1500),
        ("crates/md-server/src/delivery_actor.rs", 1450),
        ("crates/md-server/src/routes_hive_delivery.rs", 1410),
        ("crates/md-server/src/routes_hive.rs", 1340),
        ("crates/md-hive/src/manager.rs", 1340),
        ("crates/md-server/src/routes_usage_memory_kg.rs", 1210),
        ("crates/md-server/src/routes_hive_hooks.rs", 1145),
        ("crates/md-server/src/hive_poller_wake.rs", 1125),
        ("crates/md-server/src/provider_bridges.rs", 1105),
        ("crates/md-server/src/routes_agent_file.rs", 1100),
        ("crates/md-pty/src/manager.rs", 1080),
        ("crates/md-server/src/routes_fs_git.rs", 1070),
        ("crates/md-server/src/provider_bridges_opencode.rs", 1060),
        ("crates/md-server/src/routes_core.rs", 1040),
        ("crates/md-server/src/hive_poller_maintenance.rs", 1040),
        ("crates/md-server/src/blockers.rs", 1040),
        ("crates/md-server/src/routes_hive_tests.rs", 1020),
    ]);

    let mut rust_files = Vec::new();
    collect_files(&root.join("crates"), &mut rust_files);
    let mut violations = Vec::new();
    for file in rust_files {
        let rel = file
            .strip_prefix(&root)
            .expect("relative path")
            .to_string_lossy()
            .replace('\\', "/");
        if !rel.contains("/src/") || !rel.ends_with(".rs") {
            continue;
        }
        let lines = fs::read_to_string(&file).expect("read rs").lines().count();
        let cap = legacy_caps.get(rel.as_str()).copied().unwrap_or(1000);
        if lines > cap {
            violations.push(format!("{rel}: {lines} lines (cap {cap})"));
        }
    }
    assert!(
        violations.is_empty(),
        "Rust file-size ratchet violated:\n{}",
        violations.join("\n")
    );
}
