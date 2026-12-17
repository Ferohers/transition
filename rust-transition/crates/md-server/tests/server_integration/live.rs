//! Opt-in provider checks. Run with the tier2 filter and --ignored.
use super::{TestOffice, test_state};
use std::collections::HashMap;

#[tokio::test]
#[ignore = "Tier 2 live CLI smoke: requires OpenCode V2"]
async fn tier2_opencode_model_catalog_follows_active_workspace() {
    let office = TestOffice::new();
    let root = &office.root;
    let configured = root.join("configured");
    let empty = root.join("empty");
    std::fs::create_dir_all(&configured).unwrap();
    std::fs::create_dir_all(&empty).unwrap();
    let state = &office.state;
    let set_workspace = |path: &std::path::Path| {
        state
            .config
            .lock()
            .update(serde_json::json!({ "harnessHome": path }))
            .unwrap();
    };
    let model_id = "office-catalog-smoke/vendor/test-model";
    let has_custom = |models: &serde_json::Value| {
        models
            .as_array()
            .unwrap()
            .iter()
            .any(|model| model["id"] == model_id)
    };

    set_workspace(&configured);
    assert!(!has_custom(
        &office.get("/api/v1/catalog/models").await["catalog"]["providers"]["opencode"]
    ));
    std::fs::write(
        configured.join("opencode.jsonc"),
        r#"{
        // This gateway declares models without needing a listening inference service.
        "providers": {
            "office-catalog-smoke": {
                "package": "@opencode/ai/providers/openai-compatible",
                "settings": { "baseURL": "http://127.0.0.1:19199/v1" },
                "models": { "vendor/test-model": { "name": "Test Model" } },
            },
        },
    }"#,
    )
    .unwrap();
    let catalog = office.get("/api/v1/catalog/models").await;
    assert!(has_custom(&catalog["catalog"]["providers"]["opencode"]));
    let summary = office.get("/api/v1/models").await;
    let opencode = summary["engines"]
        .as_array()
        .unwrap()
        .iter()
        .find(|engine| engine["id"] == "opencode")
        .unwrap();
    assert!(has_custom(&opencode["models"]));

    std::fs::remove_file(configured.join("opencode.jsonc")).unwrap();
    assert!(!has_custom(
        &office.get("/api/v1/catalog/models").await["catalog"]["providers"]["opencode"]
    ));

    set_workspace(&empty);
    assert!(!has_custom(
        &office.get("/api/v1/catalog/models").await["catalog"]["providers"]["opencode"]
    ));
}

#[tokio::test]
#[ignore = "Tier 2 live CLI smoke: run with cargo test -p md-server --test server_integration tier2 -- --ignored"]
async fn tier2_live_provider_cli_isolation_and_mcp_smoke() {
    let reg = md_providers::ProviderRegistry::probe_installed(|b| {
        md_pty::manager::resolve_command(b).map(|p| p.to_string_lossy().into_owned())
    });
    for (prov, bin) in [("opencode", "opencode"), ("antigravity", "agy")] {
        if md_pty::manager::resolve_command(bin).is_some() {
            assert!(
                reg.version(prov).is_some(),
                "installed CLI `{bin}` must report a parseable semantic version"
            );
            assert_eq!(reg.capabilities(prov).id, prov);
        }
    }

    let root = std::env::temp_dir().join(format!("md-tier2-cli-{}", uuid::Uuid::new_v4()));
    let home = root.join("harness-home");
    let proj = root.join("workspace");
    std::fs::create_dir_all(&home).unwrap();
    std::fs::create_dir_all(&proj).unwrap();

    // Keep the smoke independent of package downloads and account credentials.
    let fixture = root.join("office-smoke-mcp.py");
    std::fs::write(
        &fixture,
        r#"
import json
import sys

for line in sys.stdin:
    message = json.loads(line)
    if "id" not in message:
        continue
    method = message.get("method")
    if method == "initialize":
        result = {
            "protocolVersion": message["params"]["protocolVersion"],
            "capabilities": {"tools": {}},
            "serverInfo": {"name": "office-smoke", "version": "1.0.0"},
        }
    elif method == "tools/list":
        result = {"tools": [{"name": "hello", "description": "A smoke fixture",
                            "inputSchema": {"type": "object"}}]}
    elif method == "tools/call":
        result = {"content": [{"type": "text", "text": "office smoke"}]}
    else:
        result = {}
    print(json.dumps({"jsonrpc": "2.0", "id": message["id"], "result": result}), flush=True)
"#,
    )
    .unwrap();
    let server = serde_json::json!({
        "name": "office-smoke", "command": "python3", "args": [fixture]
    });
    let state = test_state(&root);
    state
        .config
        .lock()
        .update(serde_json::json!({
            "harnessHome": home.to_string_lossy(),
            "onboardingComplete": true,
            "mcpDefaults": {
                "sequential-thinking": false, "time": false, "fetch": false, "context7": false
            },
            "agentSkills": {
                "tier2-oc": ["customer-research", "signup"],
                "tier2-agy": ["customer-research", "signup"]
            },
            "agentCustomMcp": {"tier2-oc": [server.clone()], "tier2-agy": [server]}
        }))
        .unwrap();

    // 1. OpenCode live CLI check with isolated XDG_DATA_HOME / OPENCODE_CONFIG (zero global opencode.log growth).
    if let Some(oc_bin) = md_pty::manager::resolve_command("opencode") {
        let global_log =
            dirs::home_dir().map(|uh| uh.join(".local/share/opencode/log/opencode.log"));
        let before_size = global_log
            .as_ref()
            .and_then(|p| std::fs::metadata(p).ok())
            .map(|m| m.len());

        let mut oc_opts = md_pty::manager::SpawnOptions {
            id: "pty-tier2-oc".into(),
            cwd: proj.to_string_lossy().into_owned(),
            command: oc_bin.to_string_lossy().into_owned(),
            args: Vec::new(),
            cols: None,
            rows: None,
            env: HashMap::from([(
                "OPENCODE_DB".into(),
                root.join("opencode.db").to_string_lossy().into_owned(),
            )]),
            shell_script: None,
            provider: Some("opencode".into()),
            resume: None,
            hive: None,
        };
        crate::hive_bootstrap::prepare_agent_spawn(
            &state,
            &mut oc_opts,
            "tier2-oc",
            "Tier2 OpenCode",
            "opencode",
            false,
            Some("worker"),
        )
        .unwrap();
        assert!(
            oc_opts
                .env
                .get("XDG_DATA_HOME")
                .is_some_and(|p| std::path::Path::new(p).starts_with(&home)),
            "XDG_DATA_HOME must stay inside harness home"
        );
        let private_skill = home.join("hive/agents/tier2-oc/.opencode/skills/copywriting");
        std::fs::create_dir_all(&private_skill).unwrap();
        std::fs::write(
            private_skill.join("SKILL.md"),
            "---\nname: copywriting\ndescription: Private copywriting test revision.\n---\n\nPrivate revision fixture.\n",
        )
        .unwrap();
        // Both roles request exactly the two shared skills. The private
        // revision must remain visible alongside them in this Office.

        // A cold OpenCode location can report an empty MCP registry before its
        // connections finish starting. Poll the same private service throughout.
        use std::process::Stdio;
        use tokio::io::{AsyncBufReadExt, BufReader};
        let mut service = tokio::process::Command::new(&oc_bin)
            .args(["serve", "--hostname", "127.0.0.1", "--port", "0"])
            .current_dir(&proj)
            .envs(&oc_opts.env)
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .kill_on_drop(true)
            .spawn()
            .unwrap();
        let mut stdout = BufReader::new(service.stdout.take().unwrap()).lines();
        let (url, password) = tokio::time::timeout(std::time::Duration::from_secs(10), async {
            let mut url = None;
            let mut password = None;
            while let Some(line) = stdout.next_line().await.unwrap() {
                if let Some(value) = line.strip_prefix("server listening on ") {
                    url = Some(value.to_owned());
                } else if let Some(value) = line.strip_prefix("server password ") {
                    password = Some(value.to_owned());
                }
                if let (Some(url), Some(password)) = (&url, &password) {
                    return (url.clone(), password.clone());
                }
            }
            panic!("OpenCode closed before reporting a local listener");
        })
        .await
        .expect("waiting for the private OpenCode service");
        assert!(url.starts_with("http://127.0.0.1:"));
        let connected = tokio::time::timeout(std::time::Duration::from_secs(20), async {
            loop {
                let out = tokio::process::Command::new(&oc_bin)
                    .args(["mcp", "list", "--server", &url])
                    .current_dir(&proj)
                    .envs(&oc_opts.env)
                    .env("OPENCODE_PASSWORD", &password)
                    .kill_on_drop(true)
                    .output()
                    .await
                    .unwrap();
                assert!(out.status.success(), "OpenCode MCP status command failed");
                let text = String::from_utf8_lossy(&out.stdout);
                if text.lines().any(|line| {
                    line.contains("office-smoke")
                        && line.split_whitespace().any(|word| word == "connected")
                }) {
                    break;
                }
                tokio::time::sleep(std::time::Duration::from_millis(250)).await;
            }
        })
        .await;
        connected.expect("OpenCode never reported the fixture MCP connected");

        for (skill, expected) in [
            ("customer-research", "Customer Research"),
            ("signup", "Signup"),
            ("copywriting", "Private revision fixture."),
        ] {
            let path = format!("/api/experimental/skill/{skill}/file/SKILL.md");
            let output = tokio::time::timeout(
                std::time::Duration::from_secs(8),
                tokio::process::Command::new(&oc_bin)
                    .args(["api", "--server", &url, "GET", &path])
                    .current_dir(&proj)
                    .envs(&oc_opts.env)
                    .env("OPENCODE_PASSWORD", &password)
                    .kill_on_drop(true)
                    .output(),
            )
            .await
            .expect("OpenCode skill request timed out")
            .expect("OpenCode skill request failed");
            assert!(output.status.success(), "OpenCode could not load {skill}");
            let body = String::from_utf8_lossy(&output.stdout);
            assert!(
                body.contains(expected),
                "OpenCode did not return the expected revision of {skill}: {}",
                body.lines().take(5).collect::<Vec<_>>().join("\n")
            );
        }
        service.kill().await.unwrap();

        let after_size = global_log
            .as_ref()
            .and_then(|p| std::fs::metadata(p).ok())
            .map(|m| m.len());
        if let (Some(b), Some(a)) = (before_size, after_size) {
            assert_eq!(
                a, b,
                "isolated opencode CLI invocation must not append to global opencode.log"
            );
        }
    }

    // 2. Agy project hooks/MCP and private skill discovery wiring.
    let mut agy_opts = md_pty::manager::SpawnOptions {
        id: "pty-tier2-agy".into(),
        cwd: proj.to_string_lossy().into_owned(),
        command: "agy".into(),
        args: Vec::new(),
        cols: None,
        rows: None,
        env: Default::default(),
        shell_script: None,
        provider: Some("antigravity".into()),
        resume: None,
        hive: None,
    };
    crate::hive_bootstrap::prepare_agent_spawn(
        &state,
        &mut agy_opts,
        "tier2-agy",
        "Tier2 AGY",
        "antigravity",
        false,
        Some("worker"),
    )
    .unwrap();
    assert!(proj.join(".agents/mcp_config.json").is_file());
    assert!(proj.join(".agents/hooks.json").is_file());
    assert!(!proj.join(".agents/skills").exists());
    assert!(!proj.join(".agents/skills.json").exists());
    let skill_workspace = home.join("hive/agents/tier2-agy/agy-skill-workspace");
    let manifest: serde_json::Value = serde_json::from_slice(
        &std::fs::read(skill_workspace.join(".agents/skills.json")).unwrap(),
    )
    .unwrap();
    assert_eq!(manifest["exclude"], serde_json::json!([]));
    let shared_skills = skill_workspace.join(".agents/skills");
    assert!(shared_skills.join("customer-research/SKILL.md").is_file());
    assert!(shared_skills.join("signup/SKILL.md").is_file());
    assert!(agy_opts.args.contains(&format!(
        "--add-dir={}",
        skill_workspace.canonicalize().unwrap().display(),
    )));

    let workspace_mcp: serde_json::Value =
        serde_json::from_slice(&std::fs::read(proj.join(".agents/mcp_config.json")).unwrap())
            .unwrap();
    assert_eq!(
        workspace_mcp["mcpServers"]["office-smoke"]["command"],
        "python3"
    );
    // Agy's management command lists account-wide servers. It doesn't verify
    // the workspace configuration used by an interactive agent session.

    // 3. Structured-runner CLI flag presence checks against installed binaries.
    for (bin, args, expected_flags) in [
        (
            "opencode",
            &["run", "--help"][..],
            &["--format", "--auto", "--standalone"][..],
        ),
        (
            "agy",
            &["--help"][..],
            &["--output-format", "--mode", "--add-dir"][..],
        ),
    ] {
        if let Some(exe) = md_pty::manager::resolve_command(bin) {
            let out = tokio::process::Command::new(&exe)
                .args(args)
                .output()
                .await
                .unwrap();
            assert!(out.status.success(), "{bin} {args:?} failed");
            let txt = format!(
                "{}\n{}",
                String::from_utf8_lossy(&out.stdout),
                String::from_utf8_lossy(&out.stderr)
            );
            for flag in expected_flags {
                assert!(
                    txt.contains(flag),
                    "{bin} {args:?} missing expected flag {flag}"
                );
            }
        }
    }

    state.pty.kill_all();
    std::fs::remove_dir_all(&root).ok();
}
