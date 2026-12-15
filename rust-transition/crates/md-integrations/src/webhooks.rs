//! Generic secret-gated inbound webhooks and TriggerHistory ledger.
//!
//! Secrets are compared in constant time (with a decoy compare on unknown
//! endpoints to prevent enumeration) and are never persisted into history.

use crate::secrets::constant_time_eq;
use md_core::repo_fs::is_safe_id;
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value};
use std::collections::HashMap;
use std::{fs, io::Write};
use std::path::{Path, PathBuf};
use std::sync::Arc;
use uuid::Uuid;

pub const TRIGGER_HISTORY_LIMIT: usize = 200;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "kebab-case")]
pub enum TriggerMode {
    #[serde(alias = "allow-all")]
    AutoDispatch,
    #[serde(alias = "strict")]
    AwaitingApproval,
    CommunicationOnly,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WebhookEndpoint {
    pub id: String,
    pub name: String,
    #[serde(skip_serializing)]
    pub secret: String,
    pub mode: TriggerMode,
    #[serde(skip)]
    schema_validator: Result<Option<Arc<jsonschema::Validator>>, String>,
    #[serde(flatten)]
    pub extra: serde_json::Map<String, serde_json::Value>,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct WebhookEndpointInput {
    pub id: String,
    #[serde(default)]
    pub name: String,
    #[serde(default)]
    pub secret: String,
    #[serde(default = "default_mode")]
    pub mode: TriggerMode,
    #[serde(flatten)]
    pub extra: serde_json::Map<String, serde_json::Value>,
}

fn default_mode() -> TriggerMode {
    TriggerMode::AwaitingApproval
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct WebhookInboundPayload {
    pub message: String,
    pub title: Option<String>,
    pub from: Option<String>,
}

#[derive(Debug, PartialEq, Eq)]
pub enum WebhookInboundError {
    Unauthorized,
    InvalidPayload,
    InvalidSchema,
    Storage,
}

fn compile_schema(extra: &Map<String, Value>) -> Result<Option<Arc<jsonschema::Validator>>, String> {
    let schema = match extra.get("schema") {
        None | Some(Value::Null) => return Ok(None),
        Some(Value::String(text)) if text.trim().is_empty() => return Ok(None),
        Some(Value::String(text)) => {
            serde_json::from_str(text).map_err(|_| "Payload schema is not valid JSON.")?
        }
        Some(schema) => schema.clone(),
    };
    jsonschema::validator_for(&schema)
        .map(|validator| Some(Arc::new(validator)))
        .map_err(|_| "Payload schema is invalid or uses an unavailable reference.".into())
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TriggerHistoryEntry {
    pub id: String,
    pub source: String,
    pub source_id: String,
    pub source_name: String,
    pub direction: String,
    pub peer: Option<String>,
    pub title: Option<String>,
    pub body: String,
    pub decision: String,
    pub task_id: Option<String>,
    pub token: String,
    pub at: i64,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub handoff: Option<WebhookHandoff>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct WebhookHandoff {
    pub target: String,
    pub nonce: String,
    pub floor: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
struct StoredWebhookEndpoint {
    pub id: String,
    pub name: String,
    pub secret: String,
    pub mode: TriggerMode,
    #[serde(flatten)]
    pub extra: serde_json::Map<String, serde_json::Value>,
}

pub struct WebhookRegistry {
    endpoints: HashMap<String, WebhookEndpoint>,
    decoy_secret: String,
    endpoints_path: Option<PathBuf>,
    history_path: Option<PathBuf>,
    history: Vec<TriggerHistoryEntry>,
}

impl WebhookRegistry {
    pub fn open(data_dir: Option<&Path>) -> Self {
        let endpoints_path = data_dir.map(|d| d.join("webhook-endpoints.json"));
        let endpoints = endpoints_path
            .as_ref()
            .and_then(|p| fs::read_to_string(p).ok())
            .and_then(|raw| serde_json::from_str::<Vec<StoredWebhookEndpoint>>(&raw).ok())
            .map(|list| {
                list.into_iter()
                    .map(|s| {
                        (
                            s.id.clone(),
                            WebhookEndpoint {
                                id: s.id,
                                name: s.name,
                                secret: s.secret,
                                mode: s.mode,
                                schema_validator: compile_schema(&s.extra),
                                extra: s.extra,
                            },
                        )
                    })
                    .collect()
            })
            .unwrap_or_default();
        let history_path = data_dir.map(|d| d.join("trigger-history.json"));
        let history = history_path
            .as_ref()
            .and_then(|p| fs::read_to_string(p).ok())
            .and_then(|raw| serde_json::from_str::<Vec<TriggerHistoryEntry>>(&raw).ok())
            .unwrap_or_default();
        Self {
            endpoints,
            decoy_secret: Uuid::new_v4().simple().to_string(),
            endpoints_path,
            history_path,
            history,
        }
    }

    pub fn upsert_endpoint(&mut self, input: WebhookEndpointInput) -> Result<WebhookEndpoint, String> {
        let secret = if input.secret.trim().is_empty() {
            self.endpoints
                .get(&input.id)
                .map(|e| e.secret.clone())
                .unwrap_or_default()
        } else {
            input.secret
        };
        if !is_safe_id(&input.id) || secret.trim().is_empty() {
            return Err("invalid webhook endpoint id or empty secret".to_string());
        }
        let name = if input.name.trim().is_empty() {
            input.id.clone()
        } else {
            input.name
        };
        let ep = WebhookEndpoint {
            id: input.id.clone(),
            name,
            secret,
            mode: input.mode,
            schema_validator: Ok(compile_schema(&input.extra)?),
            extra: input.extra,
        };
        let mut next = self.endpoints.clone();
        next.insert(input.id, ep.clone());
        self.persist_endpoint_set(&next).map_err(|e| e.to_string())?;
        self.endpoints = next;
        Ok(ep)
    }

    pub fn replace_endpoints(&mut self, incoming: Vec<WebhookEndpointInput>) -> Result<Vec<WebhookEndpoint>, String> {
        let mut next = HashMap::new();
        for input in incoming {
            if !is_safe_id(&input.id) || next.contains_key(&input.id) {
                return Err("Invalid or duplicate webhook ID.".into());
            }
            let secret = if input.secret.trim().is_empty() {
                self.endpoints
                    .get(&input.id)
                    .map(|e| e.secret.clone())
                    .unwrap_or_default()
            } else {
                input.secret
            };
            if secret.trim().is_empty() {
                return Err(format!("Webhook {} needs a secret.", input.id));
            }
            let name = if input.name.trim().is_empty() {
                input.id.clone()
            } else {
                input.name
            };
            next.insert(
                input.id.clone(),
                WebhookEndpoint {
                    id: input.id,
                    name,
                    secret,
                    mode: input.mode,
                    schema_validator: Ok(compile_schema(&input.extra)?),
                    extra: input.extra,
                },
            );
        }
        self.persist_endpoint_set(&next).map_err(|error| error.to_string())?;
        self.endpoints = next;
        Ok(self.list_endpoints())
    }

    pub fn list_endpoints(&self) -> Vec<WebhookEndpoint> {
        let mut out: Vec<_> = self.endpoints.values().cloned().collect();
        out.sort_by(|a, b| a.id.cmp(&b.id));
        out
    }

    pub fn delete_endpoint(&mut self, id: &str) -> Result<bool, md_core::CoreError> {
        let mut next = self.endpoints.clone();
        if next.remove(id).is_none() { return Ok(false); }
        self.persist_endpoint_set(&next)?;
        self.endpoints = next;
        Ok(true)
    }

    pub fn clear_all(&mut self) {
        self.endpoints.clear();
        self.history.clear();
    }

    fn persist_endpoint_set(&self, endpoints: &HashMap<String, WebhookEndpoint>) -> Result<(), md_core::CoreError> {
        let Some(ref p) = self.endpoints_path else {
            return Ok(());
        };
        let mut rows: Vec<StoredWebhookEndpoint> = endpoints
            .values()
            .map(|e| StoredWebhookEndpoint {
                id: e.id.clone(),
                name: e.name.clone(),
                secret: e.secret.clone(),
                mode: e.mode.clone(),
                extra: e.extra.clone(),
            })
            .collect();
        rows.sort_by(|a, b| a.id.cmp(&b.id));
        write_private_json(p, &rows)
    }

    pub fn accept_inbound(
        &mut self,
        endpoint_id: &str,
        presented_secret: &str,
        payload: Value,
    ) -> Result<TriggerHistoryEntry, WebhookInboundError> {
        self.accept_on_floor(endpoint_id, presented_secret, payload, "")
    }

    pub fn accept_on_floor(&mut self, endpoint_id: &str, presented_secret: &str, payload: Value,
        floor: &str) -> Result<TriggerHistoryEntry, WebhookInboundError> {
        let ep = self.endpoints.get(endpoint_id);
        let enabled = ep
            .and_then(|e| e.extra.get("enabled"))
            .and_then(|v| v.as_bool())
            .unwrap_or(true);
        let expected = ep.map(|e| e.secret.as_bytes()).unwrap_or(self.decoy_secret.as_bytes());
        let ok = constant_time_eq(presented_secret.as_bytes(), expected) && enabled;
        let Some(ep) = ep.filter(|_| ok) else {
            return Err(WebhookInboundError::Unauthorized);
        };
        let validator = ep.schema_validator.as_ref()
            .map_err(|_| WebhookInboundError::InvalidSchema)?;
        if validator.as_ref().is_some_and(|schema| !schema.is_valid(&payload)) {
            return Err(WebhookInboundError::InvalidPayload);
        }
        let payload: WebhookInboundPayload = serde_json::from_value(payload)
            .map_err(|_| WebhookInboundError::InvalidPayload)?;
        let token = Uuid::new_v4().simple().to_string();
        let decision = match ep.mode {
            TriggerMode::AutoDispatch => "approved",
            TriggerMode::AwaitingApproval | TriggerMode::CommunicationOnly => "pending",
        };
        let entry = TriggerHistoryEntry {
            id: Uuid::new_v4().simple().to_string()[..16].to_string(),
            source: "webhook".to_string(),
            source_id: ep.id.clone(),
            source_name: ep.name.clone(),
            direction: "inbound".to_string(),
            peer: payload.from,
            title: payload.title,
            body: payload.message,
            decision: decision.to_string(),
            task_id: None,
            token,
            at: chrono::Utc::now().timestamp_millis(),
            handoff: Some(WebhookHandoff {
                target: ep.extra.get("responder").or_else(|| ep.extra.get("to"))
                    .and_then(Value::as_str).map(str::trim).filter(|s| !s.is_empty())
                    .unwrap_or("god").to_owned(),
                nonce: Uuid::new_v4().simple().to_string(),
                floor: floor.to_owned(),
            }),
        };
        let mut next = self.history.clone();
        if next.len() >= TRIGGER_HISTORY_LIMIT {
            let index = next.iter().rposition(|row| row.handoff.is_none())
                .ok_or(WebhookInboundError::Storage)?;
            next.remove(index);
        }
        next.insert(0, entry.clone());
        self.persist_history(&next).map_err(|_| WebhookInboundError::Storage)?;
        self.history = next;
        Ok(entry)
    }

    pub fn lookup_by_token(&self, endpoint_id: &str, token: &str) -> Option<&TriggerHistoryEntry> {
        self.history
            .iter()
            .find(|e| e.source_id == endpoint_id && constant_time_eq(e.token.as_bytes(), token.as_bytes()))
    }

    pub fn list_history(&self) -> &[TriggerHistoryEntry] {
        &self.history
    }

    pub fn clear_history(&mut self, source: &str) -> Result<(), md_core::CoreError> {
        let retained = self.history.iter()
            .filter(|entry| entry.source != source || (entry.decision == "approved" && entry.handoff.is_some()))
            .cloned()
            .collect::<Vec<_>>();
        self.persist_history(&retained)?;
        self.history = retained;
        Ok(())
    }

    pub fn decide(&mut self, entry_id: &str, decision: &str, task_id: Option<String>, floor: &str) -> Result<TriggerHistoryEntry, String> {
        if !matches!(decision, "approved" | "rejected") { return Err("Invalid decision".into()); }
        let mut next = self.history.clone();
        let entry = next.iter_mut().find(|e| e.id == entry_id).ok_or("not_found")?;
        if let Some(handoff) = &mut entry.handoff {
            if !handoff.floor.is_empty() && handoff.floor != floor {
                return Err("Switch to the original floor to decide this trigger".into());
            }
            handoff.floor = floor.to_owned();
        }
        if entry.decision == decision { return Ok(entry.clone()); }
        if entry.decision != "pending" { return Err("This trigger has already been decided".into()); }
        entry.decision = decision.to_string();
        if decision == "rejected" {
            entry.handoff = None;
        } else if entry.handoff.is_none() {
            // Only pre-upgrade pending entries lack routing metadata. Never replay old approvals.
            let endpoint = self.endpoints.get(&entry.source_id).ok_or("Endpoint no longer exists")?;
            entry.handoff = Some(WebhookHandoff {
                target: endpoint.extra.get("responder").or_else(|| endpoint.extra.get("to"))
                    .and_then(Value::as_str).unwrap_or("god").to_owned(),
                nonce: Uuid::new_v4().simple().to_string(),
                floor: floor.to_owned(),
            });
        }
        entry.task_id = task_id;
        let result = entry.clone();
        self.persist_history(&next).map_err(|e| e.to_string())?;
        self.history = next;
        Ok(result)
    }

    pub fn mark_dispatched(&mut self, id: &str) -> Result<(), md_core::CoreError> {
        let mut next = self.history.clone();
        let Some(row) = next.iter_mut().find(|e| e.id == id) else { return Ok(()); };
        if row.handoff.take().is_none() { return Ok(()); }
        self.persist_history(&next)?;
        self.history = next;
        Ok(())
    }

    fn persist_history(&self, history: &[TriggerHistoryEntry]) -> Result<(), md_core::CoreError> {
        let Some(ref p) = self.history_path else {
            return Ok(());
        };
        write_private_json(p, history)
    }
}

fn write_private_json(p: &Path, value: &(impl Serialize + ?Sized)) -> Result<(), md_core::CoreError> {
    let json = serde_json::to_vec_pretty(value)?;
    if let Some(parent) = p.parent() {
        fs::create_dir_all(parent)?;
    }
    let tmp = p.with_extension(format!("{}.tmp", Uuid::new_v4().simple()));
    let mut options = fs::OpenOptions::new();
    options.write(true).create_new(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        options.mode(0o600);
    }
    let mut file = options.open(&tmp)?;
    let written = file.write_all(&json);
    drop(file);
    let saved = written.and_then(|()| fs::rename(&tmp, p));
    if saved.is_err() {
        let _ = fs::remove_file(&tmp);
    }
    saved.map_err(Into::into)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn webhook_validates_custom_fields_before_recording_history() {
        let mut registry = WebhookRegistry::open(None);
        let endpoint = |schema: Value| serde_json::from_value(serde_json::json!({
            "id":"audit", "secret":"fixture", "schema":schema,
        })).unwrap();
        let schema = serde_json::json!({"type":"object", "required":["message","count"],
            "properties":{"message":{"type":"string"},"count":{"type":"integer"}}});
        registry.upsert_endpoint(endpoint(Value::String(schema.to_string()))).unwrap();
        for invalid in [Value::String("{".into()), serde_json::json!({"type":"no-such-type"})] {
            assert!(registry.replace_endpoints(vec![endpoint(invalid)]).is_err());
        }
        let missing = serde_json::json!({"message":"test"});
        assert_eq!(registry.accept_inbound("audit", "wrong", missing.clone()).unwrap_err(), WebhookInboundError::Unauthorized);
        assert_eq!(registry.accept_inbound("audit", "fixture", missing).unwrap_err(), WebhookInboundError::InvalidPayload);
        let wrong_type = serde_json::json!({"message":"test","count":"2"});
        assert_eq!(registry.accept_inbound("audit", "fixture", wrong_type).unwrap_err(), WebhookInboundError::InvalidPayload);
        assert!(registry.list_history().is_empty());
        let valid = serde_json::json!({"message":"test","count":2});
        assert_eq!(registry.accept_inbound("audit", "fixture", valid).unwrap().decision, "pending");
        assert_eq!(registry.list_history().len(), 1);
    }

    #[test]
    fn webhook_gate_from_the_ui_saves_atomically_and_reopens() {
        let dir = std::env::temp_dir().join(format!("md-webhook-save-{}", Uuid::new_v4()));
        let mut registry = WebhookRegistry::open(Some(&dir));
        let read = |id, mode| serde_json::from_value(serde_json::json!({
            "id": id, "name": "Muse", "secret": "fixture-secret", "mode": mode, "enabled": false,
        })).unwrap();
        assert!(registry.replace_endpoints(vec![read("muse", "strict")]).is_ok());
        assert!(registry.replace_endpoints(vec![read("invalid/id", "allow-all")]).is_err());
        let mut reopened = WebhookRegistry::open(Some(&dir));
        assert_eq!(reopened.list_endpoints()[0].mode, TriggerMode::AwaitingApproval);
        assert_eq!(reopened.list_endpoints()[0].extra["enabled"], false);
        fs::remove_file(dir.join("webhook-endpoints.json")).unwrap();
        fs::create_dir(dir.join("webhook-endpoints.json")).unwrap();
        assert!(reopened.replace_endpoints(vec![read("new", "communication-only")]).is_err());
        assert_eq!(reopened.list_endpoints()[0].id, "muse");
        fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn webhook_failed_save_cannot_change_memory_or_acknowledge_delivery() {
        let dir = std::env::temp_dir().join(Uuid::new_v4().to_string());
        fs::create_dir_all(dir.join("webhook-endpoints.json")).unwrap();
        let mut reg = WebhookRegistry::open(Some(&dir));
        let endpoint = || serde_json::from_value(serde_json::json!({"id":"test","secret":"fixture"})).unwrap();
        assert!(reg.upsert_endpoint(endpoint()).is_err());
        assert!(reg.list_endpoints().is_empty());
        fs::remove_dir(dir.join("webhook-endpoints.json")).unwrap();
        reg.upsert_endpoint(endpoint()).unwrap();
        fs::create_dir(dir.join("trigger-history.json")).unwrap();
        assert_eq!(reg.accept_inbound("test","fixture",serde_json::json!({"message":"a"})).unwrap_err(), WebhookInboundError::Storage);
        assert!(reg.list_history().is_empty());
        fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn webhook_constant_time_auth_and_approval_ledger_work() {
        let mut reg = WebhookRegistry::open(None);
        reg.upsert_endpoint(WebhookEndpointInput {
            id: "ci-hook".into(),
            name: "CI".into(),
            secret: "super-secret".into(),
            mode: TriggerMode::AwaitingApproval,
            extra: Default::default(),
        })
        .unwrap();

        assert!(
            reg.accept_inbound(
                "ci-hook",
                "wrong",
                serde_json::json!({"message":"deploy"}),
            )
            .is_err()
        );

        let entry = reg
            .accept_inbound(
                "ci-hook",
                "super-secret",
                serde_json::json!({"message":"deploy staging","title":"Deploy","from":"ci"}),
            )
            .unwrap();
        assert_eq!(entry.decision, "pending");
        assert!(reg.lookup_by_token("ci-hook", &entry.token).is_some());
        let approved = reg.decide(&entry.id, "approved", Some("MD-20".into()), "floor-a").unwrap();
        assert_eq!(approved.task_id.as_deref(), Some("MD-20"));
        assert!(reg.decide(&entry.id, "approved", None, "floor-b").is_err());
    }
}
