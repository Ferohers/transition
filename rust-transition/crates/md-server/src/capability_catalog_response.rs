use axum::{
    Json,
    body::Bytes,
    http::{HeaderMap, StatusCode, header},
    response::{IntoResponse, Response},
};
use parking_lot::Mutex;
use serde_json::Value;
use sha2::{Digest, Sha256};
use std::{
    fs::{File, Metadata},
    io::{Read, Result},
    path::{Path, PathBuf},
    time::SystemTime,
};

#[derive(PartialEq, Eq)]
struct CatalogStamp {
    len: u64,
    modified: SystemTime,
    #[cfg(unix)]
    identity: (u64, u64, i64, i64),
}

impl CatalogStamp {
    fn read(metadata: &Metadata) -> Result<Self> {
        #[cfg(unix)]
        use std::os::unix::fs::MetadataExt;

        Ok(Self {
            len: metadata.len(),
            modified: metadata.modified()?,
            #[cfg(unix)]
            identity: (
                metadata.dev(),
                metadata.ino(),
                metadata.ctime(),
                metadata.ctime_nsec(),
            ),
        })
    }
}

#[derive(Clone)]
struct CatalogBody {
    json: Bytes,
    etag: String,
}

struct CachedCatalog {
    path: PathBuf,
    stamp: CatalogStamp,
    body: CatalogBody,
}

#[derive(Default)]
pub(super) struct CatalogResponseCache(Mutex<Option<CachedCatalog>>);

impl CatalogResponseCache {
    fn read(&self, path: &Path) -> Option<CatalogBody> {
        // Check and rebuild together so simultaneous reads share one snapshot.
        let mut cached = self.0.lock();
        let mut file = File::open(path).ok()?;
        let stamp = CatalogStamp::read(&file.metadata().ok()?).ok()?;
        if let Some(entry) = &*cached
            && entry.path == path
            && entry.stamp == stamp
        {
            return Some(entry.body.clone());
        }
        let mut source = Vec::new();
        file.read_to_end(&mut source).ok()?;
        let catalog: Value = serde_json::from_slice(&source).ok()?;
        let json = Bytes::from(serde_json::to_vec(&catalog).ok()?);
        let body = CatalogBody {
            etag: format!("\"{:x}\"", Sha256::digest(&json)),
            json,
        };
        if CatalogStamp::read(&file.metadata().ok()?).ok()? == stamp {
            *cached = Some(CachedCatalog {
                path: path.to_owned(),
                stamp,
                body: body.clone(),
            });
        }
        Some(body)
    }

    pub(super) fn respond(&self, path: Option<&Path>, headers: &HeaderMap) -> Response {
        let Some(body) = path.and_then(|path| self.read(path)) else {
            return (
                [(header::CACHE_CONTROL, "no-store")],
                Json(super::empty_capabilities_catalog()),
            )
                .into_response();
        };
        let validators = headers.get_all(header::IF_NONE_MATCH);
        let unchanged = validators
            .iter()
            .filter_map(|value| value.to_str().ok())
            .flat_map(|value| value.split(',').map(str::trim))
            .any(|tag| tag == "*" || tag.strip_prefix("W/").unwrap_or(tag) == body.etag);
        let cache_headers = [
            (header::CACHE_CONTROL, "private, no-cache"),
            (header::ETAG, body.etag.as_str()),
        ];
        if unchanged {
            (StatusCode::NOT_MODIFIED, cache_headers).into_response()
        } else {
            (
                cache_headers,
                [(header::CONTENT_TYPE, "application/json")],
                body.json,
            )
                .into_response()
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::to_bytes;
    use std::fs;

    #[tokio::test]
    async fn catalog_revalidates_and_reads_atomic_replacements() {
        let root = std::env::temp_dir().join(format!("md-catalog-{}", uuid::Uuid::new_v4()));
        fs::create_dir(&root).unwrap();
        let path = root.join("catalog.json");
        let original = r#"{"entries":["first"]}"#;
        let updated = r#"{"entries":["later"]}"#;
        fs::write(&path, original).unwrap();
        let cache = CatalogResponseCache::default();
        let first = cache.respond(Some(&path), &HeaderMap::new());
        assert_eq!(first.status(), StatusCode::OK);
        assert_eq!(first.headers()[header::CONTENT_TYPE], "application/json");
        assert_eq!(first.headers()[header::CACHE_CONTROL], "private, no-cache");
        let first_tag = first.headers()[header::ETAG].clone();
        assert_eq!(to_bytes(first.into_body(), 1024).await.unwrap(), original);

        let mut incoming = HeaderMap::new();
        incoming.insert(
            header::IF_NONE_MATCH,
            format!("\"other\", W/{}", first_tag.to_str().unwrap())
                .parse()
                .unwrap(),
        );
        let unchanged = cache.respond(Some(&path), &incoming);
        assert_eq!(unchanged.status(), StatusCode::NOT_MODIFIED);
        assert_eq!(unchanged.headers()[header::ETAG], first_tag);
        assert!(
            to_bytes(unchanged.into_body(), 1024)
                .await
                .unwrap()
                .is_empty()
        );

        let replacement = root.join("replacement.json");
        fs::write(&replacement, updated).unwrap();
        fs::rename(&replacement, &path).unwrap();
        let changed = cache.respond(Some(&path), &incoming);
        assert_eq!(changed.status(), StatusCode::OK);
        assert_ne!(changed.headers()[header::ETAG], first_tag);
        assert_eq!(to_bytes(changed.into_body(), 1024).await.unwrap(), updated);

        fs::write(&path, b"{").unwrap();
        let invalid = cache.respond(Some(&path), &incoming);
        assert_eq!(invalid.headers()[header::CACHE_CONTROL], "no-store");
        assert!(!invalid.headers().contains_key(header::ETAG));
        fs::write(&path, original).unwrap();
        assert_eq!(
            cache.respond(Some(&path), &incoming).status(),
            StatusCode::NOT_MODIFIED
        );
        fs::remove_dir_all(root).unwrap();
    }
}
