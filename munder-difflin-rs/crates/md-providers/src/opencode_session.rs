//! OpenCode V2's authenticated local session inbox.

use reqwest::{Client, Method, StatusCode, Url};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::time::Duration;

#[derive(Clone)]
pub struct SessionInbox {
    client: Client,
    endpoint: Url,
    password: String,
    session_id: String,
    model: Option<ModelRef>,
}

#[derive(Debug, thiserror::Error)]
pub enum InboxError {
    #[error("invalid OpenCode loopback endpoint")]
    Endpoint,
    #[error("OpenCode inbox request failed: {0}")]
    Request(#[from] reqwest::Error),
    #[error("OpenCode inbox returned HTTP {0}")]
    Status(StatusCode),
    #[error("OpenCode inbox returned an unexpected receipt")]
    Receipt,
    #[error("OpenCode model must use provider/model format")]
    ModelFormat,
    #[error("OpenCode session did not select the configured model")]
    ModelMismatch,
    #[error("Saved OpenCode conversation was not found")]
    SavedSessionMissing,
}

#[derive(Deserialize)]
struct Envelope<T> {
    data: T,
}

#[derive(Deserialize)]
struct SessionInfo {
    id: String,
    model: Option<ModelRef>,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
struct ModelRef {
    #[serde(rename = "providerID")]
    provider: String,
    id: String,
}

impl ModelRef {
    fn parse(value: &str) -> Result<Self, InboxError> {
        let (provider, id) = value.split_once('/').ok_or(InboxError::ModelFormat)?;
        if provider.is_empty() || id.is_empty() {
            return Err(InboxError::ModelFormat);
        }
        Ok(Self { provider: provider.into(), id: id.into() })
    }
}

#[derive(Deserialize)]
struct Admission {
    #[serde(rename = "sessionID")]
    session_id: String,
    id: String,
}

#[derive(Serialize)]
struct Submission<'a> {
    id: &'a str,
    text: &'a str,
    delivery: &'static str,
    metadata: SubmissionMetadata<'a>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct SubmissionMetadata<'a> {
    office_queue_id: &'a str,
    source: &'a str,
}

pub fn queue_message_id(queue_id: &str) -> String {
    format!("msg_{:x}", Sha256::digest(queue_id.as_bytes()))
}

impl SessionInbox {
    pub fn new(
        endpoint: &str,
        password: String,
        session_id: String,
        model: Option<&str>,
    ) -> Result<Self, InboxError> {
        let endpoint = Url::parse(endpoint).map_err(|_| InboxError::Endpoint)?;
        if endpoint.scheme() != "http"
            || endpoint.host_str() != Some("127.0.0.1")
            || endpoint.port().is_none()
            || endpoint.path() != "/"
            || endpoint.query().is_some()
            || endpoint.fragment().is_some()
            || !endpoint.username().is_empty()
            || endpoint.password().is_some()
        {
            return Err(InboxError::Endpoint);
        }
        let client = Client::builder()
            .no_proxy()
            .redirect(reqwest::redirect::Policy::none())
            .timeout(Duration::from_secs(8))
            .build()?;
        Ok(Self {
            client,
            endpoint,
            password,
            session_id,
            model: model.map(ModelRef::parse).transpose()?,
        })
    }

    pub fn session_id(&self) -> &str {
        &self.session_id
    }

    pub async fn saved_session_exists(&self) -> Result<bool, InboxError> {
        let response = self
            .request(Method::GET, &format!("api/session/{}", self.session_id))?
            .send()
            .await?;
        if response.status() == StatusCode::NOT_FOUND {
            return Ok(false);
        }
        let found: Envelope<SessionInfo> = response.error_for_status()?.json().await?;
        if found.data.id != self.session_id {
            return Err(InboxError::Receipt);
        }
        if self.model.as_ref().is_some_and(|model| found.data.model.as_ref() != Some(model)) {
            return Err(InboxError::ModelMismatch);
        }
        Ok(true)
    }

    fn request(&self, method: Method, path: &str) -> Result<reqwest::RequestBuilder, InboxError> {
        let url = self.endpoint.join(path).map_err(|_| InboxError::Endpoint)?;
        Ok(self
            .client
            .request(method, url)
            .basic_auth("opencode", Some(&self.password)))
    }

    pub async fn ensure_session(&self) -> Result<(), InboxError> {
        let mut body = serde_json::json!({ "id": self.session_id });
        if let Some(model) = &self.model {
            body["model"] = serde_json::json!(model);
        }
        let created: Envelope<SessionInfo> = self
            .request(Method::POST, "api/session")?
            .json(&body)
            .send()
            .await?
            .error_for_status()?
            .json()
            .await?;
        if created.data.id != self.session_id {
            return Err(InboxError::Receipt);
        }
        if let Some(model) = &self.model
            && created.data.model.as_ref() != Some(model)
        {
            let path = format!("api/session/{}", self.session_id);
            self.request(Method::POST, &format!("{path}/model"))?
                .json(&serde_json::json!({ "model": model }))
                .send()
                .await?
                .error_for_status()?;
            let updated: Envelope<SessionInfo> = self.request(Method::GET, &path)?
                .send()
                .await?
                .error_for_status()?
                .json()
                .await?;
            if updated.data.id != self.session_id || updated.data.model.as_ref() != Some(model) {
                return Err(InboxError::ModelMismatch);
            }
        }
        Ok(())
    }

    /// Admits a message to the inbox under a stable Duman queue identity.
    pub async fn submit(
        &self,
        queue_id: &str,
        source: &str,
        text: &str,
        synthetic: bool,
    ) -> Result<(), InboxError> {
        let method = if synthetic { "synthetic" } else { "prompt" };
        let id = queue_message_id(queue_id);
        let response = self
            .request(
                Method::POST,
                &format!("api/session/{}/{method}", self.session_id),
            )?
            .json(&Submission {
                id: &id,
                text,
                delivery: "queue",
                metadata: SubmissionMetadata {
                    office_queue_id: queue_id,
                    source,
                },
            })
            .send()
            .await?;
        if !response.status().is_success() {
            return Err(InboxError::Status(response.status()));
        }
        let queued: Envelope<Admission> = response.json().await?;
        if queued.data.session_id != self.session_id || queued.data.id != id {
            return Err(InboxError::Receipt);
        }
        Ok(())
    }
}
