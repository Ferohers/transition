use super::TestOffice;
use axum::{
    body::Body,
    http::{Request, StatusCode},
};
use serde_json::{Value, json};

fn analyst_file() -> Value {
    json!({
        "spec": "munder-difflin/agent@2",
        "name": "Research Analyst",
        "description": "Public source analyst",
        "parts": ["configs", "mcpServers", "skills", "memories"],
        "configs": {
            "provider": "opencode",
            "role": "Research markets",
            "goal": "Write grounded briefs"
        },
        "mcpServers": [
            { "id": "mcp-fetch", "command": "npx", "args": ["-y", "fetch-mcp"] }
        ],
        "skills": [
            { "name": "brief-writer", "description": "Brief skill", "files": { "SKILL.md": "# Brief Writer\n" } }
        ],
        "memories": [
            { "content": "Always cite primary sources." }
        ]
    })
}

#[tokio::test]
async fn agent_file_plan_applies_the_role_and_exports_selected_parts() {
    let office = TestOffice::with_home();
    let file = analyst_file();
    let plan = office
        .send(
            "POST",
            "/api/v1/agent-file/plan",
            json!({"agentId":null,"file":file}),
        )
        .await;
    assert_eq!(plan["ok"], true);
    let accept: Vec<_> = plan["changes"]
        .as_array()
        .unwrap()
        .iter()
        .map(|change| change["id"].as_str().unwrap())
        .collect();
    assert!(accept.contains(&"configs:role"));
    let applied = office
        .send(
            "POST",
            "/api/v1/agent-file/apply",
            json!({
                "agentId":"analyst-1", "file":file, "accept":accept, "fresh":true
            }),
        )
        .await;
    assert_eq!(applied["ok"], true);
    assert_eq!(applied["card"]["name"], file["name"]);
    assert_eq!(applied["card"]["description"], file["configs"]["role"]);
    // Fresh imports return card fields for the browser to save with the new agent.
    let mut agent = applied["card"].clone();
    agent["id"] = json!("analyst-1");
    assert!(
        office
            .put_roster(&json!({
                "agents":[agent], "archived":[], "restorable":[]
            }))
            .await
    );
    let exported = office
        .send(
            "POST",
            "/api/v1/agent-file/export",
            json!({
                "agentId":"analyst-1", "parts":["configs","memories","skills"]
            }),
        )
        .await;
    assert_eq!(exported["ok"], true);
    let bundle: Value = serde_json::from_str(exported["json"].as_str().unwrap()).unwrap();
    assert_eq!(bundle["name"], file["name"]);
    assert_eq!(bundle["configs"]["role"], file["configs"]["role"]);
    assert!(bundle.get("mcpServers").is_none());
}

#[tokio::test]
async fn custom_template_is_listed_and_readable_until_deleted() {
    let office = TestOffice::with_home();
    let name = "My Custom Template";
    let saved = office.send("POST","/api/v1/templates/pro/save",json!({
        "name":name, "description":"Saved from web","file":analyst_file(),"accepted":["configs"]
    })).await;
    assert_eq!(saved["ok"], true);
    let id = saved["id"].as_str().unwrap();
    let uri = format!("/api/v1/templates/pro/{id}");
    let listed = async || {
        office
            .get("/api/v1/templates/pro")
            .await
            .as_array()
            .unwrap()
            .iter()
            .any(|role| role["id"] == id && role["builtIn"] == false)
    };
    assert!(listed().await);
    let read = office.get(&uri).await;
    assert_eq!(read["file"]["name"], name);
    assert_eq!(read["file"]["description"], "Saved from web");
    let deleted = office
        .request(
            Request::delete(&uri).body(Body::empty()).unwrap(),
            StatusCode::OK,
        )
        .await;
    assert_eq!(deleted["ok"], true);
    assert!(!listed().await);
    assert_eq!(office.get(&uri).await["ok"], false);
}

#[tokio::test]
async fn legacy_agent_export_and_memory_preference_round_trip() {
    let office = TestOffice::with_home();
    let exported = office
        .send(
            "POST",
            "/api/v1/agents/export",
            json!({"id":"analyst-1","name":"Research Analyst","engine":"opencode"}),
        )
        .await;
    assert_eq!(exported["agent"]["name"], "Research Analyst");
    let imported = office
        .send("POST", "/api/v1/agents/import", &exported)
        .await;
    assert_eq!(imported["agent"], exported["agent"]);
    for enabled in [true, false] {
        let config = office
            .send(
                "POST",
                "/api/v1/agents/settings",
                json!({
                    "agentId":"analyst-1","kind":"codexMemory","value":enabled
                }),
            )
            .await;
        assert_eq!(
            config["agentCodexMemoryOn"]
                .as_array()
                .unwrap()
                .contains(&json!("analyst-1")),
            enabled
        );
    }
}

#[tokio::test]
async fn role_catalog_exposes_bundled_templates_skills_and_hosted_tools() {
    let office = TestOffice::with_home();
    let templates = office.get("/api/v1/templates").await;
    let list_json = office.get("/api/v1/templates/pro").await;
    let mut bundled: Vec<_> = templates
        .as_array()
        .unwrap()
        .iter()
        .map(|t| {
            t["file"]
                .as_str()
                .unwrap()
                .strip_suffix(".agent.json")
                .unwrap()
        })
        .collect();
    let mut listed: Vec<_> = list_json
        .as_array()
        .unwrap()
        .iter()
        .map(|r| r["id"].as_str().unwrap())
        .collect();
    bundled.sort_unstable();
    listed.sort_unstable();
    assert_eq!(listed, bundled);
    assert!(listed.windows(2).all(|pair| pair[0] != pair[1]));
    let capabilities = office
        .send(
            "POST",
            "/api/v1/catalog/capabilities/installed",
            json!({"cwds":[],"agentIds":[]}),
        )
        .await;
    assert!(capabilities["tools"].is_array());
    for id in ["email-and-lifecycle-marketer", "account-executive"] {
        let role = list_json
            .as_array()
            .unwrap()
            .iter()
            .find(|role| role["id"] == id)
            .unwrap();
        assert!(
            role["skillIds"]
                .as_array()
                .unwrap()
                .iter()
                .any(|skill| skill == "cold-email")
        );
    }

    // Reading template with ?provider=opencode selects OpenCode MCPs and skills.
    let read_json = office
        .get("/api/v1/templates/pro/brand-and-graphic-designer?provider=opencode")
        .await;
    let opencode_mcps = read_json["file"]["mcpServers"]["catalog"]
        .as_array()
        .unwrap();
    assert!(
        opencode_mcps.iter().any(|v| v == "canva") && opencode_mcps.iter().any(|v| v == "figma")
    );
    assert!(
        !read_json["file"]["catalog"]
            .as_array()
            .unwrap()
            .iter()
            .any(|v| v["id"] == "kw-design")
    );
    // Built-in MCP catalog exposes hosted HTTP endpoints.
    let builtins_json = office.get("/api/v1/catalog/mcp-builtins").await;
    let entries = builtins_json["entries"].as_array().unwrap();
    assert!(
        entries
            .iter()
            .any(|e| e["id"] == "figma" && e["transport"] == "http")
    );
    assert!(
        entries
            .iter()
            .any(|e| e["id"] == "exa" && e["transport"] == "http")
    );

    // Skills endpoint includes bundled Docker role-skills.
    let skills_json = office.get("/api/v1/skills").await;
    assert!(
        skills_json
            .as_array()
            .unwrap()
            .iter()
            .any(|s| s == "hallmark")
    );
}

#[tokio::test]
async fn applying_opencode_role_survives_a_stale_roster_write() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let home = state.harness_home().unwrap();
    assert!(office.put_roster(&json!({
        "version": 1,
        "agents": [
            { "id": "god", "isGod": true, "name": "Altan", "provider": "opencode", "cwd": home },
            { "id": "opencode-brand", "name": "Pam", "provider": "opencode", "cwd": home },
        ],
        "archived": [],
        "restorable": [],
        "queues": {}
    })).await);
    let mut stale = office.get("/api/v1/roster").await;
    let designer = stale["agents"]
        .as_array_mut()
        .unwrap()
        .iter_mut()
        .find(|agent| agent["id"] == "opencode-brand")
        .unwrap();
    designer["agentFile"] = json!("previous-role");
    designer["description"] = json!("previous description");
    let graphic = office
        .get("/api/v1/templates/pro/graphic-designer?provider=opencode")
        .await;
    assert_eq!(
        graphic["file"]["mcpServers"]["catalog"],
        json!(["canva", "fetch"])
    );
    assert!(
        graphic["file"]["skills"]["catalog"]
            .as_array()
            .unwrap()
            .iter()
            .any(|skill| skill == "graphic-design-production")
    );

    let apply_json = office
        .send(
            "POST",
            "/api/v1/agents/apply-role",
            json!({
                "agentId": "opencode-brand",
                "templateId": "graphic-designer"
            }),
        )
        .await;
    assert_eq!(apply_json["ok"], true);
    assert_eq!(apply_json["provider"], "opencode");
    assert_eq!(apply_json["nextStart"], true);

    let cfg_after = state.config.lock().read();
    assert_eq!(cfg_after.extra["agentMcp"]["opencode-brand"]["canva"], true);
    assert_eq!(cfg_after.extra["agentMcp"]["opencode-brand"]["fetch"], true);
    assert!(
        !graphic["file"]["configs"]["capabilities"]
            .as_array()
            .unwrap()
            .is_empty()
    );
    assert_eq!(
        apply_json["card"]["capabilities"],
        graphic["file"]["configs"]["capabilities"]
    );
    let registry = state.hive.lock().registry();
    let role = registry["agents"]["opencode-brand"]["role"]
        .as_str()
        .unwrap();
    assert_eq!(role, graphic["file"]["configs"]["role"]);
    assert!(role.contains("graphic-design-production"));

    // Replay the browser snapshot that predates the role change.
    stale["agentChanges"] = json!({"opencode-brand": ["description", "agentFile"]});
    assert!(office.put_roster(&stale).await);
    let after_save = office.get("/api/v1/roster").await;
    let saved = after_save["agents"]
        .as_array()
        .unwrap()
        .iter()
        .find(|agent| agent["id"] == "opencode-brand")
        .unwrap();
    assert_eq!(saved["agentFile"], "graphic-designer");
    assert_eq!(saved["description"], role);

    office.send("PATCH", "/api/v1/config", json!({
        "agentCustomMcp": {
            "opencode-brand": [{"name": "design-library", "url": "https://example.invalid/mcp"}]
        }
    })).await;
    let evidence = office.get("/api/v1/diagnostics/mcp/opencode-brand").await;
    assert_eq!(evidence["reason"], "inactive");
    assert!(
        evidence["configured"]
            .as_array()
            .unwrap()
            .contains(&json!("design-library"))
    );
    assert_eq!(evidence["observations"], json!({}));
}
