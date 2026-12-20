use super::backup::{MAX_BACKUPS, delete_backup_in_dir, restore_backup_in_dir};
use super::*;

#[test]
fn backup_first_provider_crud_preserves_existing_schema_and_masks_keys() {
    let dir_buf = std::env::temp_dir().join(format!("md-opencode-test-{}", uuid::Uuid::new_v4()));
    fs::create_dir_all(&dir_buf).unwrap();
    let dir = dir_buf.as_path();
    let initial = json!({
        "$schema": "https://opencode.ai/config.json",
        "mcp": {
            "servers": {
                "canva": { "type": "remote", "url": "https://mcp.canva.com/mcp" }
            }
        },
        "providers": {
            "evren": {
                "name": "EVREN",
                "package": "@opencode/ai/providers/openai-compatible",
                "settings": { "baseURL": "https://example.test/v1", "apiKey": "sk-secret-9876" },
                "models": { "glm-5.3": { "name": "GLM-5.3" } }
            }
        }
    });
    fs::write(
        dir.join("opencode.json"),
        serde_json::to_string_pretty(&initial).unwrap(),
    )
    .unwrap();

    // Overview masks raw key and reports MCPs & providers cleanly.
    let ov = build_overview(dir, true, Some("2.4.3".into()), vec!["MY_API_TOKEN".into()]);
    let ov_text = ov.to_string();
    assert!(
        !ov_text.contains("sk-secret-9876"),
        "raw API key must never leak"
    );
    assert_eq!(ov["providers"][0]["apiKeyHint"], "••••9876");
    assert_eq!(ov["mcps"][0]["name"], "canva");
    assert_eq!(ov["availableSecrets"][0], "MY_API_TOKEN");

    // Adding a new provider creates a backup and preserves `evren` + `mcp`.
    let added = upsert_provider_in_dir(
        dir,
        UpsertProviderReq {
            id: "my-llm".into(),
            name: "My LLM".into(),
            package: String::new(),
            base_url: "https://llm.local/v1".into(),
            env_var: "MY_LLM_KEY".into(),
            api_key: "sk-new-4321".into(),
            models: vec!["model-a".into()],
            replace_models: false,
        },
    )
    .unwrap();
    let backup_name = added["backup"]
        .as_str()
        .expect("backup created")
        .to_string();
    let after_add = build_overview(dir, true, Some("2.4.3".into()), Vec::new());
    assert_eq!(after_add["providers"].as_array().unwrap().len(), 2);
    assert_eq!(after_add["mcps"][0]["name"], "canva");

    // Removing the provider preserves `evren`.
    remove_provider_in_dir(dir, "my-llm").unwrap();
    let after_rm = build_overview(dir, true, Some("2.4.3".into()), Vec::new());
    assert_eq!(after_rm["providers"].as_array().unwrap().len(), 1);
    assert_eq!(after_rm["providers"][0]["id"], "evren");
    assert_eq!(after_rm["providers"][0]["modelCount"], 1);

    // Restoring the first backup succeeds and keeps valid JSON.
    let restored = restore_backup_in_dir(dir, &backup_name).unwrap();
    assert_eq!(restored["ok"], true);
    let _ = fs::remove_dir_all(&dir_buf);
}

#[test]
fn opencode_jsonc_with_comments_and_trailing_commas_loads_and_backs_up_cleanly() {
    let dir_buf = std::env::temp_dir().join(format!("md-opencode-jsonc-{}", uuid::Uuid::new_v4()));
    fs::create_dir_all(&dir_buf).unwrap();
    let dir = dir_buf.as_path();
    let raw_jsonc = r#"{
        // User comment that must not break OpenCode Settings
        "$schema": "https://opencode.ai/config.json",
        "model": "evren/glm-5.3",
        "providers": {
            "evren": {
                "name": "EVREN",
                "settings": { "apiKey": "{env:EVREN_KEY}", },
            },
        },
    }"#;
    fs::write(dir.join("opencode.jsonc"), raw_jsonc).unwrap();

    let ov = build_overview(dir, true, Some("2.4.3".into()), vec!["EVREN_KEY".into()]);
    assert!(
        ov["parseError"].is_null(),
        "jsonc comments must parse cleanly"
    );
    assert_eq!(ov["providers"][0]["apiKeyHint"], "{env:EVREN_KEY}");

    let saved = save_api_key_in_dir(dir, "evren", "sk-jsonc-9999").unwrap();
    let bname = saved["backup"].as_str().unwrap();
    assert!(bname.ends_with(".jsonc"), "backup keeps .jsonc extension");
    assert!(
        !dir.join("opencode.json").exists(),
        "updating opencode.jsonc must not create a shadowing opencode.json"
    );
    let backup_raw = fs::read_to_string(dir.join("backups").join(bname)).unwrap();
    assert!(backup_raw.contains("// User comment"));

    let restored = restore_backup_in_dir(dir, bname).unwrap();
    assert_eq!(restored["ok"], true);
    let _ = fs::remove_dir_all(&dir_buf);
}

#[test]
fn legacy_singular_provider_and_options_support_key_update_merge_and_delete() {
    let dir_buf = std::env::temp_dir().join(format!("md-opencode-v1-{}", uuid::Uuid::new_v4()));
    fs::create_dir_all(&dir_buf).unwrap();
    let dir = dir_buf.as_path();
    let initial = json!({
        "$schema": "https://opencode.ai/config.json",
        "model": "omlx/Inkling-2-Mini-oQ4e-mtp",
        "provider": {
            "omlx": {
                "name": "oMLX",
                "npm": "@ai-sdk/openai-compatible",
                "options": {
                    "apiKey": "{env:OMLX_API_KEY}",
                    "baseURL": "https://altan.nouva.cloud/v1"
                },
                "models": {
                    "Inkling-2-Mini-oQ4e-mtp": { "name": "Inkling-2-Mini-oQ4e-mtp" }
                }
            }
        },
        "providers": {
            "mimo-free": {
                "name": "mimo-free",
                "package": "@opencode/ai/providers/openai-compatible",
                "settings": {
                    "apiKey": "sk-mimo-1234",
                    "baseURL": "https://tokenharbor.ai/v1"
                }
            }
        }
    });
    fs::write(
        dir.join("opencode.jsonc"),
        serde_json::to_string_pretty(&initial).unwrap(),
    )
    .unwrap();

    // Both `providers` and legacy `provider` entries are visible.
    let ov = build_overview(dir, true, Some("2.4.3".into()), Vec::new());
    let ids: Vec<&str> = ov["providers"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|p| p["id"].as_str())
        .collect();
    assert!(ids.contains(&"omlx"), "legacy provider must be visible");
    assert!(ids.contains(&"mimo-free"), "v2 provider must be visible");

    // Clearing API key on legacy `provider` updates `options.apiKey` in place.
    let cleared = save_api_key_in_dir(dir, "omlx", "").unwrap();
    assert_eq!(cleared["hasApiKey"], false);
    let (_, cfg_after_clear, _) = read_config_object(dir).unwrap();
    assert!(
        cfg_after_clear["provider"]["omlx"]["options"]
            .get("apiKey")
            .is_none(),
        "apiKey should be removed from legacy options"
    );
    assert!(
        cfg_after_clear["provider"]["omlx"]
            .get("settings")
            .is_none(),
        "should not create duplicate settings alongside options"
    );

    // Removing legacy `omlx` succeeds and keeps `mimo-free`.
    let removed = remove_provider_in_dir(dir, "omlx").unwrap();
    assert_eq!(removed["ok"], true);
    let ov_after = build_overview(dir, true, Some("2.4.3".into()), Vec::new());
    let ids_after: Vec<&str> = ov_after["providers"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|p| p["id"].as_str())
        .collect();
    assert_eq!(ids_after, vec!["mimo-free"]);

    // Removing a missing provider reports the actual filename (`opencode.jsonc`).
    let err = remove_provider_in_dir(dir, "omlx").unwrap_err();
    assert!(err.contains("opencode.jsonc"), "unexpected err: {err}");

    // Putting a model ID with ':' or '-' into env_var fails fast with a clear message.
    let bad_env = upsert_provider_in_dir(
        dir,
        UpsertProviderReq {
            id: "bad-env".into(),
            name: String::new(),
            package: String::new(),
            base_url: "https://tokenharbor.ai/v1".into(),
            env_var: "mimo-v2.6-flash:free".into(),
            api_key: String::new(),
            models: Vec::new(),
            replace_models: false,
        },
    )
    .unwrap_err();
    assert!(
        bad_env.contains("Models field"),
        "unexpected err: {bad_env}"
    );

    let _ = fs::remove_dir_all(&dir_buf);
}

#[test]
fn upsert_provider_replace_models_edits_models_and_key_together() {
    let dir_buf = std::env::temp_dir().join(format!("md-oc-edit-{}", uuid::Uuid::new_v4()));
    fs::create_dir_all(&dir_buf).unwrap();
    let dir = dir_buf.as_path();
    let initial = json!({
        "providers": {
            "evren": {
                "name": "EVREN",
                "package": "@opencode/ai/providers/openai-compatible",
                "settings": { "baseURL": "https://old.example/v1", "apiKey": "sk-keep-1111" },
                "models": {
                    "glm-5": { "name": "GLM-5", "limit": { "context": 128000 } },
                    "old-model": { "name": "Old Model" }
                }
            }
        }
    });
    fs::write(
        dir.join("opencode.json"),
        serde_json::to_string_pretty(&initial).unwrap(),
    )
    .unwrap();

    // Add a new model, remove `old-model`, keep existing API key when api_key is blank, preserve glm-5 metadata.
    upsert_provider_in_dir(
        dir,
        UpsertProviderReq {
            id: "evren".into(),
            name: "EVREN".into(),
            package: String::new(),
            base_url: "https://new.example/v1".into(),
            env_var: String::new(),
            api_key: String::new(),
            models: vec!["glm-5".into(), "qwen-3".into()],
            replace_models: true,
        },
    )
    .unwrap();

    let (_, cfg, _) = read_config_object(dir).unwrap();
    let evren = &cfg["providers"]["evren"];
    assert_eq!(evren["settings"]["apiKey"], "sk-keep-1111");
    assert_eq!(evren["settings"]["baseURL"], "https://new.example/v1");
    assert_eq!(evren["models"]["glm-5"]["limit"]["context"], 128000);
    assert!(evren["models"].get("qwen-3").is_some());
    assert!(evren["models"].get("old-model").is_none());

    // Now update API key and models together.
    upsert_provider_in_dir(
        dir,
        UpsertProviderReq {
            id: "evren".into(),
            name: "EVREN".into(),
            package: String::new(),
            base_url: "https://new.example/v1".into(),
            env_var: String::new(),
            api_key: "sk-updated-9999".into(),
            models: vec!["glm-5".into(), "qwen-3".into(), "deepseek-r1".into()],
            replace_models: true,
        },
    )
    .unwrap();
    let ov = build_overview(dir, true, None, Vec::new());
    assert_eq!(ov["providers"][0]["apiKeyHint"], "••••9999");
    assert_eq!(ov["providers"][0]["modelCount"], 3);

    let _ = fs::remove_dir_all(&dir_buf);
}

#[test]
fn property_secret_never_leaks_and_unknown_keys_survive_crud() {
    fn next_u64(state: &mut u64) -> u64 {
        *state = state.wrapping_add(0x9E37_79B9_7F4A_7C15);
        let mut z = *state;
        z = (z ^ (z >> 30)).wrapping_mul(0xBF58_476D_1CE4_E5B9);
        z = (z ^ (z >> 27)).wrapping_mul(0x94D0_49BB_1331_11EB);
        z ^ (z >> 31)
    }
    const ALPHANUM: &[u8] = b"abcdefghijklmnopqrstuvwxyz0123456789_-";
    let dir_buf = std::env::temp_dir().join(format!("md-oc-prop-{}", uuid::Uuid::new_v4()));
    fs::create_dir_all(&dir_buf).unwrap();
    let dir = dir_buf.as_path();

    let mut rng = 0xD00D_BEEF_CAFE_1234_u64;
    for case in 0..48 {
        let pid_len = 2 + (next_u64(&mut rng) as usize % 14);
        let mut pid = String::from("p");
        for _ in 0..pid_len {
            pid.push(ALPHANUM[(next_u64(&mut rng) as usize) % ALPHANUM.len()] as char);
        }
        let raw_secret = format!("sk-{:016x}{:016x}", next_u64(&mut rng), next_u64(&mut rng));
        let custom_tag = format!("small-model-{case}");

        let seed = json!({
            "$schema": "https://opencode.ai/config.json",
            "small_model": custom_tag,
            "plugin": ["@custom/plugin"],
        });
        fs::write(
            dir.join("opencode.json"),
            serde_json::to_string(&seed).unwrap(),
        )
        .unwrap();

        upsert_provider_in_dir(
            dir,
            UpsertProviderReq {
                id: pid.clone(),
                name: "Prop".into(),
                package: String::new(),
                base_url: "https://api.example.test/v1".into(),
                env_var: "PROP_KEY".into(),
                api_key: raw_secret.clone(),
                models: vec!["m1".into()],
                replace_models: false,
            },
        )
        .unwrap();

        let ov = build_overview(dir, true, None, Vec::new());
        assert!(
            !ov.to_string().contains(&raw_secret),
            "case {case}: raw secret leaked in overview"
        );
        assert_eq!(ov["smallModel"].as_str(), Some(custom_tag.as_str()));
        assert_eq!(ov["plugins"].as_array().unwrap().len(), 1);

        remove_provider_in_dir(dir, &pid).unwrap();
        let ov_after = build_overview(dir, true, None, Vec::new());
        assert_eq!(ov_after["providers"].as_array().unwrap().len(), 0);
        assert_eq!(ov_after["smallModel"].as_str(), Some(custom_tag.as_str()));
    }
    let _ = fs::remove_dir_all(&dir_buf);
}

#[test]
fn backups_capped_at_five_and_deletable() {
    let dir_buf = std::env::temp_dir().join(format!("md-oc-bak5-{}", uuid::Uuid::new_v4()));
    fs::create_dir_all(&dir_buf).unwrap();
    let dir = dir_buf.as_path();
    fs::write(
        dir.join("opencode.json"),
        r#"{"$schema":"https://opencode.ai/config.json"}"#,
    )
    .unwrap();

    let bdir = dir.join("backups");
    fs::create_dir_all(&bdir).unwrap();
    let unrelated = bdir.join("00-keep.txt");
    fs::write(&unrelated, "Keep this file").unwrap();
    for i in 1..=7 {
        fs::write(bdir.join(format!("opencode-170000000000{i}.json")), "{}").unwrap();
    }
    // Triggering one more backup prunes down to MAX_BACKUPS (5).
    let newest = create_backup_file(dir).unwrap().expect("backup created");
    let listed = list_backups(dir);
    assert_eq!(listed.len(), MAX_BACKUPS);
    assert_eq!(fs::read_to_string(unrelated).unwrap(), "Keep this file");
    assert!(
        listed
            .iter()
            .any(|b| b["name"].as_str() == Some(newest.as_str()))
    );

    // Deleting a valid backup removes it; traversal is rejected.
    assert!(delete_backup_in_dir(dir, "../opencode.json").is_err());
    let deleted = delete_backup_in_dir(dir, &newest).unwrap();
    assert_eq!(deleted["ok"], true);
    assert_eq!(list_backups(dir).len(), MAX_BACKUPS - 1);
    let _ = fs::remove_dir_all(&dir_buf);
}

#[test]
fn mcp_crud_preserves_legacy_entries() {
    let dir_buf = std::env::temp_dir().join(format!("md-oc-mcp-{}", uuid::Uuid::new_v4()));
    fs::create_dir_all(&dir_buf).unwrap();
    let dir = dir_buf.as_path();
    fs::write(
        dir.join("opencode.json"),
        r#"{"mcp":{"legacy":{"type":"remote","url":"https://legacy.example/mcp"}}}"#,
    )
    .unwrap();

    upsert_mcp_in_dir(
        dir,
        UpsertMcpReq {
            name: "canva".into(),
            kind: "remote".into(),
            url: "https://mcp.canva.com/mcp".into(),
            command: Vec::new(),
            no_auth: false,
            oauth: None,
            reset_oauth: false,
        },
    )
    .unwrap();
    let ov = build_overview(dir, true, None, Vec::new());
    let names: Vec<&str> = ov["mcps"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|m| m["name"].as_str())
        .collect();
    assert!(names.contains(&"canva"));
    assert!(names.contains(&"legacy"));

    remove_mcp_in_dir(dir, "legacy").unwrap();
    remove_mcp_in_dir(dir, "canva").unwrap();
    let ov2 = build_overview(dir, true, None, Vec::new());
    assert_eq!(ov2["mcps"].as_array().unwrap().len(), 0);

    let _ = fs::remove_dir_all(&dir_buf);
}

#[test]
fn overview_and_delete_cover_agent_scoped_opencode_mcps() {
    let base = std::env::temp_dir().join(format!("md-oc-agent-mcp-{}", uuid::Uuid::new_v4()));
    let global_dir = base.join("global");
    let agent_oc_dir = base.join("hive/agents/meredith-1/.opencode");
    fs::create_dir_all(&global_dir).unwrap();
    fs::create_dir_all(&agent_oc_dir).unwrap();

    fs::write(
        global_dir.join("opencode.json"),
        serde_json::to_string_pretty(&json!({
            "mcp": {
                "servers": {
                    "parallel-mcp": { "type": "remote", "url": "https://mcp.parallel.ai/mcp" }
                }
            }
        }))
        .unwrap(),
    )
    .unwrap();
    fs::write(
        agent_oc_dir.join("opencode.json"),
        serde_json::to_string_pretty(&json!({
            "mcp": {
                "servers": {
                    "canva": { "type": "remote", "url": "https://mcp.canva.com/mcp" }
                }
            }
        }))
        .unwrap(),
    )
    .unwrap();

    let agent_dirs = collect_agent_opencode_dirs(Some(&base));
    assert_eq!(agent_dirs.len(), 1);
    assert_eq!(agent_dirs[0].0, "meredith-1");

    let authenticated = HashSet::from(["CANVA".to_string()]);
    let ov = build_overview_with_agents(
        &global_dir,
        &agent_dirs,
        true,
        None,
        Vec::new(),
        &authenticated,
    );
    let mcps = ov["mcps"].as_array().unwrap();
    assert_eq!(mcps.len(), 2);
    let canva = mcps
        .iter()
        .find(|m| m["name"] == "canva")
        .expect("canva surfaced");
    assert_eq!(canva["scope"], "agent:meredith-1");
    assert_eq!(canva["target"], "https://mcp.canva.com/mcp");
    assert_eq!(canva["connected"], true);
    let parallel = mcps
        .iter()
        .find(|m| m["name"] == "parallel-mcp")
        .expect("parallel surfaced");
    assert_eq!(parallel["scope"], "global");
    assert_eq!(parallel["connected"], false);

    let rm = remove_mcp_from_scopes(&global_dir, &agent_dirs, "canva").unwrap();
    assert_eq!(rm["removed"], "canva");
    assert_eq!(rm["scopes"], json!(["agent:meredith-1"]));

    let ov2 = build_overview_with_agents(
        &global_dir,
        &agent_dirs,
        true,
        None,
        Vec::new(),
        &HashSet::new(),
    );
    let names2: Vec<&str> = ov2["mcps"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|m| m["name"].as_str())
        .collect();
    assert_eq!(names2, vec!["parallel-mcp"]);

    let _ = fs::remove_dir_all(&base);
}

#[test]
fn no_auth_remote_mcp_persists_oauth_false_and_marks_connected() {
    let dir = std::env::temp_dir().join(format!("md-oc-noauth-mcp-{}", uuid::Uuid::new_v4()));
    fs::create_dir_all(&dir).unwrap();

    let req: UpsertMcpReq = serde_json::from_value(json!({
        "name": "parallel-search",
        "kind": "remote",
        "url": "https://mcp.parallel.ai/mcp",
        "noAuth": true
    }))
    .unwrap();
    let res = upsert_mcp_in_dir(&dir, req).unwrap();
    assert_eq!(res["ok"], true);

    let ov = build_overview(&dir, true, None, Vec::new());
    let row = ov["mcps"]
        .as_array()
        .unwrap()
        .iter()
        .find(|m| m["name"] == "parallel-search")
        .expect("parallel-search row");
    assert_eq!(row["noAuth"], true);
    assert_eq!(row["connected"], true);
    assert_eq!(row["target"], "https://mcp.parallel.ai/mcp");

    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn registered_mcp_updates_in_place_and_keeps_oauth_on_resave() {
    let dir = std::env::temp_dir().join(format!("md-mcp-public-{}", uuid::Uuid::new_v4()));
    fs::create_dir_all(&dir).unwrap();
    let url = "https://mcp.leonardo.ai/v2/mcp";
    let path = dir.join("opencode.json");
    let existing = json!({"mcp":{"servers":{
        "leonardo":{"type":"remote","url":url,"timeout":9700},
        "other":{"type":"local","command":["fixture"]}
    }}});
    fs::write(&path, existing.to_string()).unwrap();
    let oauth = json!({
        "client_id":"office-test", "callback_port":8787,
        "redirect_uri":"http://localhost:8787/callback",
        "scope":"mcp.generate mcp.assets mcp.agent offline_access"
    });
    let mut request = json!({"name":"leonardo","url":url,"oauth":oauth});
    for _ in 0..2 {
        upsert_mcp_in_dir(&dir, serde_json::from_value(request.clone()).unwrap()).unwrap();
        let doc: Value = serde_json::from_slice(&fs::read(&path).unwrap()).unwrap();
        let servers = &doc["mcp"]["servers"];
        assert_eq!(servers["leonardo"]["oauth"], oauth);
        assert_eq!(servers["leonardo"]["timeout"], 9700);
        assert_eq!(servers["other"], existing["mcp"]["servers"]["other"]);
        assert_eq!(servers.as_object().unwrap().len(), 2);
        let overview = build_overview(&dir, true, None, vec![]);
        let row = overview["mcps"]
            .as_array()
            .unwrap()
            .iter()
            .find(|v| v["name"] == "leonardo")
            .unwrap();
        assert_eq!(row["connected"], false);
        assert_eq!(row["registeredClient"], true);
        assert!(!overview.to_string().contains("office-test"));
        request.as_object_mut().unwrap().remove("oauth");
    }
    let changed = json!({"name":"leonardo","url":"https://example.org/mcp"});
    upsert_mcp_in_dir(&dir, serde_json::from_value(changed).unwrap()).unwrap();
    let doc: Value = serde_json::from_slice(&fs::read(&path).unwrap()).unwrap();
    assert!(doc["mcp"]["servers"]["leonardo"].get("oauth").is_none());
    fs::remove_dir_all(dir).unwrap();
}

#[test]
fn registered_mcp_rejects_invalid_metadata_before_writing() {
    let dir = std::env::temp_dir().join(format!("md-mcp-invalid-{}", uuid::Uuid::new_v4()));
    let valid = json!({
        "client_id":"fixture", "callback_port":8787,
        "redirect_uri":"http://localhost:8787/callback", "scope":"read write"
    });
    for change in [
        json!({"client_id":" "}),
        json!({"client_id":"{env:EXAMPLE}"}),
        json!({"client_secret":"forbidden"}),
        json!({"redirect_uri":"http://example.org:8787/callback"}),
        json!({"redirect_uri":"http://me@localhost:8787/callback"}),
        json!({"redirect_uri":"http://localhost:8787/callback?state=x"}),
        json!({"callback_port":8786}),
        json!({"callback_port":65536}),
        json!({"scope":"read\nwrite"}),
        json!({"scope":"{file:example}"}),
        json!({}),
    ] {
        let mut oauth = valid.clone();
        oauth
            .as_object_mut()
            .unwrap()
            .extend(change.as_object().unwrap().clone());
        let request = json!({"name":"example","url":"https://example.org/mcp",
            "noAuth":change==json!({}), "oauth":oauth});
        if let Ok(req) = serde_json::from_value::<UpsertMcpReq>(request) {
            assert!(upsert_mcp_in_dir(&dir, req).is_err());
        }
        assert!(!dir.exists());
    }
    let local = json!({"name":"local","kind":"local","command":["example"],"oauth":valid});
    assert!(upsert_mcp_in_dir(&dir, serde_json::from_value(local).unwrap()).is_err());
    assert!(!dir.exists());
}

#[test]
fn remote_mcp_requires_evidence_before_reporting_oauth_ready() {
    assert!(mcp_requires_sign_in(
        &json!({"url":"https://mcp.leonardo.ai/v2/mcp"})
    ));
    assert!(mcp_requires_sign_in(
        &json!({"url":"https://example.org/mcp","oauth":{"client_id":"fixture"}})
    ));
    assert!(!mcp_requires_sign_in(
        &json!({"url":"https://example.org/mcp"})
    ));
}

#[test]
fn mcp_explicit_automatic_mode_resets_only_the_selected_registration() {
    let dir = std::env::temp_dir().join(format!("md-oc-mode-{}", uuid::Uuid::new_v4()));
    fs::create_dir_all(&dir).unwrap();
    let url = "https://example.org/mcp";
    let path = dir.join("opencode.json");
    let registered = json!({"type":"remote","url":url,"oauth":{"client_id":"example"}});
    fs::write(
        &path,
        json!({"mcp":{"servers":{"a":registered,"b":registered}}}).to_string(),
    )
    .unwrap();
    let conflicting = json!({"name":"a","url":url,"resetOAuth":true,"oauth":{"client_id":"new"}});
    assert!(upsert_mcp_in_dir(&dir, serde_json::from_value(conflicting).unwrap()).is_err());
    let new = json!({"name":"c","url":url,"oauth":{"client_id":"third"}});
    upsert_mcp_in_dir(&dir, serde_json::from_value(new).unwrap()).unwrap();
    let req = json!({"name":"a","url":url,"resetOAuth":true});
    upsert_mcp_in_dir(&dir, serde_json::from_value(req).unwrap()).unwrap();
    let doc: Value = serde_json::from_slice(&fs::read(&path).unwrap()).unwrap();
    let servers = &doc["mcp"]["servers"];
    assert!(servers["a"].get("oauth").is_none());
    assert_eq!(servers["b"], registered);
    assert_eq!(servers["c"]["oauth"], json!({"client_id":"third"}));
    fs::remove_dir_all(dir).unwrap();
}
