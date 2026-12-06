//! Realtime voice ephemeral token mint (Gemini 4 Live primary, OpenAI Realtime fallback).

use crate::secrets::SecretStore;
use chrono::{Duration as ChronoDuration, Utc};
use serde::Serialize;
use serde_json::{Value, json};
use std::time::Duration;

pub const GEMINI_LIVE_MODEL: &str = "gemini-4-live";
pub const REALTIME_MODEL: &str = "gpt-realtime-2.1";
pub const GEMINI_KEY_REF: &str = "apikey:gemini";
pub const GOOGLE_KEY_REF: &str = "apikey:google";
const OPENAI_KEY_REF: &str = "apikey:openai";
const GEMINI_AUTH_TOKENS_URL: &str = "https://generativelanguage.googleapis.com/v1beta/auth_tokens";
pub const GEMINI_LIVE_WS_URL: &str = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained";
const CLIENT_SECRETS_URL: &str = "https://api.openai.com/v1/realtime/client_secrets";
const LEGACY_SESSIONS_URL: &str = "https://api.openai.com/v1/realtime/sessions";

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MintTokenResult {
    pub ok: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub provider: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub token: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub expires_at: Option<i64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub session_config: Option<Value>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub error: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub code: Option<String>,
}

pub fn has_gemini_key(secrets: &SecretStore) -> bool {
    secrets.has_secret(GEMINI_KEY_REF) || secrets.has_secret(GOOGLE_KEY_REF)
}

pub fn has_openai_key(secrets: &SecretStore) -> bool {
    secrets.has_secret(OPENAI_KEY_REF)
}

pub fn active_voice_provider(secrets: &SecretStore) -> Option<&'static str> {
    if has_gemini_key(secrets) {
        Some("gemini")
    } else if has_openai_key(secrets) {
        Some("openai")
    } else {
        None
    }
}

pub async fn mint_gemini_live_token(
    gemini_key: Option<String>,
    model: Option<&str>,
    voice: Option<&str>,
) -> MintTokenResult {
    let Some(key) = gemini_key else {
        return MintTokenResult {
            ok: false,
            provider: Some("gemini".to_string()),
            token: None,
            expires_at: None,
            session_config: None,
            error: Some("no Gemini API key set — add apikey:gemini in Settings".to_string()),
            code: Some("no_key".to_string()),
        };
    };

    let chosen_model = model
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or(GEMINI_LIVE_MODEL)
        .to_string();
    let constrained_model = if chosen_model.starts_with("models/") {
        chosen_model.clone()
    } else {
        format!("models/{chosen_model}")
    };

    let client = match reqwest::Client::builder()
        .timeout(Duration::from_secs(15))
        .build()
    {
        Ok(c) => c,
        Err(e) => {
            return MintTokenResult {
                ok: false,
                provider: Some("gemini".to_string()),
                token: None,
                expires_at: None,
                session_config: None,
                error: Some(e.to_string()),
                code: Some("network".to_string()),
            };
        }
    };

    let now = Utc::now();
    let expire_dt = now + ChronoDuration::minutes(30);
    let new_session_dt = now + ChronoDuration::minutes(2);
    let chosen_voice = voice
        .map(str::trim)
        .filter(|s| !s.is_empty() && !s.eq_ignore_ascii_case("default"))
        .map(ToString::to_string);
    let mut live_config = json!({
        "responseModalities": ["AUDIO"],
        "thinkingConfig": {
            "thinkingLevel": "MINIMAL"
        },
        "contextWindowCompression": {
            "triggerTokens": "104857",
            "slidingWindow": { "targetTokens": "52428" }
        },
        "sessionResumption": {}
    });
    if let Some(ref v) = chosen_voice {
        live_config["speechConfig"] = json!({
            "voiceConfig": {
                "prebuiltVoiceConfig": {
                    "voiceName": v
                }
            }
        });
    }
    let payload = json!({
        "uses": 1,
        "expireTime": expire_dt.to_rfc3339(),
        "newSessionExpireTime": new_session_dt.to_rfc3339(),
        "liveConnectConstraints": {
            "model": constrained_model,
            "config": live_config
        }
    });

    let resp = match client
        .post(GEMINI_AUTH_TOKENS_URL)
        .header("x-goog-api-key", &key)
        .json(&payload)
        .send()
        .await
    {
        Ok(r) => r,
        Err(e) => {
            return MintTokenResult {
                ok: false,
                provider: Some("gemini".to_string()),
                token: None,
                expires_at: None,
                session_config: None,
                error: Some(e.to_string()),
                code: Some("network".to_string()),
            };
        }
    };

    let status = resp.status();
    let body: Value = resp.json().await.unwrap_or(Value::Null);
    if !status.is_success() {
        let msg = body
            .pointer("/error/message")
            .and_then(|v| v.as_str())
            .map(ToString::to_string)
            .unwrap_or_else(|| format!("HTTP {status}"));
        return MintTokenResult {
            ok: false,
            provider: Some("gemini".to_string()),
            token: None,
            expires_at: None,
            session_config: None,
            error: Some(msg),
            code: Some("mint_failed".to_string()),
        };
    }

    let token = body
        .get("name")
        .and_then(|v| v.as_str())
        .or_else(|| body.get("token").and_then(|v| v.as_str()))
        .map(ToString::to_string);
    let expires_at = body
        .get("expireTime")
        .and_then(|v| v.as_str())
        .and_then(|s| chrono::DateTime::parse_from_rfc3339(s).ok())
        .map(|dt| dt.timestamp())
        .or_else(|| Some(expire_dt.timestamp()));

    match token {
        Some(tok) if !tok.is_empty() => MintTokenResult {
            ok: true,
            provider: Some("gemini".to_string()),
            token: Some(tok),
            expires_at,
            session_config: Some(json!({
                "provider": "gemini",
                "model": chosen_model,
                "wsUrl": GEMINI_LIVE_WS_URL,
                "voice": chosen_voice,
            })),
            error: None,
            code: None,
        },
        _ => MintTokenResult {
            ok: false,
            provider: Some("gemini".to_string()),
            token: None,
            expires_at: None,
            session_config: None,
            error: Some("Gemini auth_tokens returned no ephemeral token".to_string()),
            code: Some("no_token".to_string()),
        },
    }
}

pub async fn mint_realtime_token(
    openai_key: Option<String>,
    model: Option<&str>,
) -> MintTokenResult {
    let Some(key) = openai_key else {
        return MintTokenResult {
            ok: false,
            provider: Some("openai".to_string()),
            token: None,
            expires_at: None,
            session_config: None,
            error: Some("no Gemini or OpenAI API key set — add apikey:gemini (Gemini 4 Live) or apikey:openai in Settings".to_string()),
            code: Some("no_key".to_string()),
        };
    };

    let chosen_model = model
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or(REALTIME_MODEL)
        .to_string();

    let client = match reqwest::Client::builder()
        .timeout(Duration::from_secs(15))
        .build()
    {
        Ok(c) => c,
        Err(e) => {
            return MintTokenResult {
                ok: false,
                provider: Some("openai".to_string()),
                token: None,
                expires_at: None,
                session_config: None,
                error: Some(e.to_string()),
                code: Some("network".to_string()),
            };
        }
    };

    let mut res = client
        .post(CLIENT_SECRETS_URL)
        .bearer_auth(&key)
        .json(&json!({ "session": { "type": "realtime", "model": chosen_model } }))
        .send()
        .await;

    if let Ok(ref r) = res
        && r.status().as_u16() == 404
    {
        res = client
            .post(LEGACY_SESSIONS_URL)
            .bearer_auth(&key)
            .json(&json!({ "model": chosen_model }))
            .send()
            .await;
    }

    let resp = match res {
        Ok(r) => r,
        Err(e) => {
            return MintTokenResult {
                ok: false,
                provider: Some("openai".to_string()),
                token: None,
                expires_at: None,
                session_config: None,
                error: Some(e.to_string()),
                code: Some("network".to_string()),
            };
        }
    };

    let status = resp.status();
    let body: Value = resp.json().await.unwrap_or(Value::Null);
    if !status.is_success() {
        let msg = body
            .pointer("/error/message")
            .and_then(|v| v.as_str())
            .map(ToString::to_string)
            .unwrap_or_else(|| format!("HTTP {status}"));
        return MintTokenResult {
            ok: false,
            provider: Some("openai".to_string()),
            token: None,
            expires_at: None,
            session_config: None,
            error: Some(msg),
            code: Some("mint_failed".to_string()),
        };
    }

    let token = body
        .get("value")
        .and_then(|v| v.as_str())
        .or_else(|| body.pointer("/client_secret/value").and_then(|v| v.as_str()))
        .map(ToString::to_string);
    let expires_at = body
        .get("expires_at")
        .and_then(|v| v.as_i64())
        .or_else(|| body.pointer("/client_secret/expires_at").and_then(|v| v.as_i64()));

    match token {
        Some(tok) if !tok.is_empty() => MintTokenResult {
            ok: true,
            provider: Some("openai".to_string()),
            token: Some(tok),
            expires_at,
            session_config: Some(json!({ "provider": "openai", "model": chosen_model })),
            error: None,
            code: None,
        },
        _ => MintTokenResult {
            ok: false,
            provider: Some("openai".to_string()),
            token: None,
            expires_at: None,
            session_config: None,
            error: Some("mint returned no ephemeral token".to_string()),
            code: Some("no_token".to_string()),
        },
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn active_voice_provider_prefers_gemini_over_openai() {
        let mut store = SecretStore::open_in_memory();
        assert_eq!(active_voice_provider(&store), None);
        store.set_secret(OPENAI_KEY_REF, "apikey", "sk-test").unwrap();
        assert_eq!(active_voice_provider(&store), Some("openai"));
        store.set_secret(GOOGLE_KEY_REF, "apikey", "AIza-google").unwrap();
        assert_eq!(active_voice_provider(&store), Some("gemini"));
        store.delete_secret(GOOGLE_KEY_REF).unwrap();
        assert_eq!(active_voice_provider(&store), Some("openai"));
        store.set_secret(GEMINI_KEY_REF, "apikey", "AIza-test").unwrap();
        assert_eq!(active_voice_provider(&store), Some("gemini"));
    }
}
