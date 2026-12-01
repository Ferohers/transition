//! Local-only HTTP file sharing (`fileShare:*`) without external tunnels.

use crate::secrets::constant_time_eq;
use md_core::repo_fs::safe_resolve;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::collections::HashMap;
use std::path::PathBuf;
use std::sync::Arc;
use uuid::Uuid;

pub const MAX_SHARE_BYTES: u64 = 100 * 1024 * 1024;
const SHARE_LIFETIME_MS: i64 = 24 * 60 * 60 * 1000;
pub const MAX_ACTIVE_SHARES: usize = 20;

#[derive(Debug)]
pub struct SharedUpload(pub PathBuf);

impl Drop for SharedUpload {
    fn drop(&mut self) {
        let _ = std::fs::remove_file(&self.0);
    }
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SharedFileEntry {
    pub id: String,
    pub file_name: String,
    #[serde(skip_serializing)]
    pub abs_path: PathBuf,
    pub bytes: u64,
    pub password_protected: bool,
    #[serde(skip_serializing)]
    password_hash: Option<[u8; 32]>,
    pub created_at: i64,
    pub expires_at: i64,
    #[serde(skip_serializing)]
    normalize_code: bool,
    #[serde(skip_serializing)]
    upload: Option<Arc<SharedUpload>>,
}

impl SharedFileEntry {
    pub fn is_upload(&self) -> bool {
        self.upload.is_some()
    }
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ShareCreateReq {
    pub root: String,
    pub rel: String,
    pub password: Option<String>,
}

#[derive(Default)]
pub struct FileShareRegistry {
    shares: HashMap<String, SharedFileEntry>,
}

impl FileShareRegistry {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn create_share(&mut self, req: &ShareCreateReq) -> Result<SharedFileEntry, String> {
        let abs =
            safe_resolve(&req.root, &req.rel).ok_or_else(|| "path escapes root".to_string())?;
        let meta = std::fs::metadata(&abs).map_err(|e| e.to_string())?;
        if !meta.is_file() {
            return Err("only regular files can be shared".to_string());
        }
        let file_name = abs
            .file_name()
            .map(|n| n.to_string_lossy().into_owned())
            .unwrap_or_else(|| "file".to_string());
        if meta.len() > MAX_SHARE_BYTES {
            return Err("file exceeds 100 MiB".to_string());
        }
        self.insert(abs, file_name, meta.len(), req.password.as_deref(), false, None)
    }

    pub fn create_generated_share(
        &mut self,
        abs_path: PathBuf,
        file_name: String,
        bytes: u64,
        password: &str,
    ) -> Result<SharedFileEntry, String> {
        self.insert(abs_path, file_name, bytes, Some(password), true, None)
    }

    pub fn create_upload(
        &mut self,
        upload: SharedUpload,
        file_name: String,
        bytes: u64,
        password: &str,
    ) -> Result<SharedFileEntry, String> {
        self.insert(
            upload.0.clone(),
            file_name,
            bytes,
            Some(password),
            true,
            Some(Arc::new(upload)),
        )
    }

    fn insert(
        &mut self,
        abs_path: PathBuf,
        file_name: String,
        bytes: u64,
        password: Option<&str>,
        normalize_code: bool,
        upload: Option<Arc<SharedUpload>>,
    ) -> Result<SharedFileEntry, String> {
        self.prune_expired();
        if self.shares.len() >= MAX_ACTIVE_SHARES {
            return Err("Revoke an existing share before creating another.".into());
        }
        let id = Uuid::new_v4().simple().to_string();
        let password_hash = password
            .filter(|p| !p.is_empty())
            .map(|p| Sha256::digest(p.as_bytes()).into());
        let created_at = chrono::Utc::now().timestamp_millis();
        let entry = SharedFileEntry {
            id: id.clone(),
            file_name,
            abs_path,
            bytes,
            password_protected: password_hash.is_some(),
            password_hash,
            created_at,
            expires_at: created_at + SHARE_LIFETIME_MS,
            normalize_code,
            upload,
        };
        self.shares.insert(id, entry.clone());
        Ok(entry)
    }

    pub fn prune_expired(&mut self) {
        let now = chrono::Utc::now().timestamp_millis();
        self.shares.retain(|_, entry| entry.expires_at > now);
    }

    pub fn list_shares(&self) -> Vec<SharedFileEntry> {
        let now = chrono::Utc::now().timestamp_millis();
        let mut out: Vec<_> = self
            .shares
            .values()
            .filter(|entry| entry.expires_at > now)
            .cloned()
            .collect();
        out.sort_by_key(|a| std::cmp::Reverse(a.created_at));
        out
    }

    pub fn stop_share(&mut self, id: &str) -> bool {
        self.shares.remove(id).is_some()
    }

    pub fn stop_all(&mut self) -> usize {
        let n = self.shares.len();
        self.shares.clear();
        n
    }

    pub fn get_share(&self, id: &str) -> Option<&SharedFileEntry> {
        self.shares
            .get(id)
            .filter(|entry| entry.expires_at > chrono::Utc::now().timestamp_millis())
    }

    pub fn authorize(
        &self,
        id: &str,
        password: Option<&str>,
    ) -> Result<&SharedFileEntry, &'static str> {
        let entry = self.get_share(id).ok_or("not_found")?;
        if let Some(expected) = entry.password_hash {
            let mut provided = password.unwrap_or("").to_owned();
            if entry.normalize_code {
                provided.retain(|ch| !ch.is_ascii_whitespace() && ch != '-');
                provided.make_ascii_uppercase();
            }
            let got = Sha256::digest(provided.as_bytes());
            if !constant_time_eq(&expected, &got) {
                return Err("unauthorized");
            }
        }
        Ok(entry)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn shares_file_with_optional_password() {
        let dir = std::env::temp_dir().join(format!(
            "md-share-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        std::fs::create_dir_all(&dir).unwrap();
        std::fs::write(dir.join("note.txt"), "hello").unwrap();

        let mut reg = FileShareRegistry::new();
        let entry = reg
            .create_share(&ShareCreateReq {
                root: dir.to_string_lossy().into_owned(),
                rel: "note.txt".into(),
                password: Some("pass123".into()),
            })
            .unwrap();
        assert!(reg.authorize(&entry.id, Some("wrong")).is_err());
        assert!(reg.authorize(&entry.id, Some("pass123")).is_ok());
        assert!(reg.stop_share(&entry.id));
        std::fs::remove_dir_all(&dir).ok();
    }
}
