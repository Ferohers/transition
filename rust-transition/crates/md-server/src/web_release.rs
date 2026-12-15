//! Content-addressed snapshots of the shipped browser assets.
use axum::{
    Extension,
    body::Body,
    extract::Path as RequestPath,
    http::{HeaderValue, StatusCode, header},
    response::{IntoResponse, Response},
};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    collections::BTreeMap,
    fs,
    io::{self, Read},
    path::{Path, PathBuf},
    sync::Arc,
};

const MANIFEST: &str = ".release.json";

#[derive(Clone)]
pub(crate) struct WebRelease {
    store: PathBuf,
    current: String,
    releases: Arc<BTreeMap<String, Manifest>>,
}

#[derive(Serialize, Deserialize)]
struct Manifest {
    files: BTreeMap<String, Asset>,
}

#[derive(Serialize, Deserialize)]
struct Asset {
    size: u64,
    hash: String,
}

impl Asset {
    fn new(bytes: &[u8]) -> Self {
        Self {
            size: bytes.len() as u64,
            hash: digest(bytes),
        }
    }
}

fn digest(bytes: &[u8]) -> String {
    format!("{:x}", Sha256::digest(bytes))
}

fn collect(web: &Path, dir: &Path, files: &mut BTreeMap<String, Asset>) -> io::Result<()> {
    for file in fs::read_dir(dir)? {
        let file = file?;
        if file.file_name().to_string_lossy().starts_with('.') {
            continue;
        }
        let path = file.path();
        let kind = file.file_type()?;
        if kind.is_dir() {
            collect(web, &path, files)?;
        } else if kind.is_file() {
            let name = path
                .strip_prefix(web)
                .map_err(io::Error::other)?
                .to_string_lossy()
                .replace('\\', "/");
            files.insert(name, Asset::new(&fs::read(path)?));
        }
    }
    Ok(())
}

impl WebRelease {
    pub(crate) fn prepare(web: &Path, data: &Path) -> io::Result<Self> {
        let mut files = BTreeMap::new();
        for directory in ["assets", "src"] {
            collect(web, &web.join(directory), &mut files)?;
        }
        files.insert(
            "cth-web.js".into(),
            Asset::new(&fs::read(web.join("cth-web.js"))?),
        );
        let manifest = Manifest { files };
        let bytes = serde_json::to_vec(&manifest)?;
        let current = digest(&bytes);
        let store = data.join("web-releases");
        fs::create_dir_all(&store)?;
        let live = store.join(&current);
        if !live.exists() {
            let staging = store.join(format!(".stage-{}", uuid::Uuid::new_v4()));
            fs::create_dir(&staging)?;
            let publish = (|| -> io::Result<()> {
                for (name, asset) in &manifest.files {
                    let payload = fs::read(web.join(name))?;
                    if digest(&payload) != asset.hash {
                        return Err(io::Error::other(
                            "web source changed while publishing assets",
                        ));
                    }
                    let target = staging.join(name);
                    if let Some(parent) = target.parent() {
                        fs::create_dir_all(parent)?;
                    }
                    fs::write(target, payload)?;
                }
                fs::write(staging.join(MANIFEST), bytes)?;
                fs::rename(&staging, &live)?;
                Ok(())
            })();
            if publish.is_err() {
                let _ = fs::remove_dir_all(&staging);
                if !live.is_dir() {
                    publish?;
                }
            }
        }

        // Keep the published graph across image replacement so already-open tabs can
        // resolve lazy imports from the release they started with.
        let mut releases = BTreeMap::new();
        for entry in fs::read_dir(&store)? {
            let entry = entry?;
            let id = entry.file_name().to_string_lossy().into_owned();
            if !entry.file_type()?.is_dir()
                || id.len() != 64
                || !id.bytes().all(|b| b.is_ascii_hexdigit())
            {
                continue;
            }
            let Ok(raw) = fs::read(entry.path().join(MANIFEST)) else {
                continue;
            };
            if digest(&raw) == id
                && let Ok(manifest) = serde_json::from_slice(&raw)
            {
                releases.insert(id, manifest);
            }
        }
        if !releases.contains_key(&current) {
            return Err(io::Error::other(
                "published web release metadata failed verification",
            ));
        }
        // Preserve recently opened tabs and at least two rollback revisions.
        // Only verified, content-addressed snapshots are eligible for expiry.
        let mut prior: Vec<_> = releases.keys().filter(|id| *id != &current)
            .filter_map(|id| {
                let modified = fs::metadata(store.join(id).join(MANIFEST)).ok()?.modified().ok()?;
                Some((modified, id.clone()))
            }).collect();
        prior.sort_unstable_by(|a, b| b.cmp(a));
        for (time, id) in prior.into_iter().skip(2) {
            if time.elapsed().is_ok_and(|age| age.as_secs() > 7 * 86400)
                && fs::remove_dir_all(store.join(&id)).is_ok()
            {
                releases.remove(&id);
            }
        }
        Ok(Self {
            store,
            current,
            releases: Arc::new(releases),
        })
    }

    pub(crate) fn render(&self, html: &str) -> String {
        let prefix = format!("/office-static/{}", self.current);
        html.replace("./assets/", &format!("{prefix}/assets/"))
            .replace("./src/app.js", &format!("{prefix}/src/app.js"))
            .replace("/cth-web.js", &format!("{prefix}/cth-web.js"))
    }

    fn verified_asset(&self, release: &str, name: &str) -> Option<Vec<u8>> {
        let asset = self.releases.get(release)?.files.get(name)?;
        let root = self.store.join(release);
        let path = md_core::repo_fs::safe_resolve(root.to_str()?, name)?;
        let file = md_core::repo_fs::open_nofollow_read(&path).ok()?;
        let mut bytes = Vec::new();
        file.take(asset.size.saturating_add(1))
            .read_to_end(&mut bytes)
            .ok()?;
        (bytes.len() as u64 == asset.size && digest(&bytes) == asset.hash).then_some(bytes)
    }
}

pub(crate) async fn asset(
    Extension(release): Extension<Option<WebRelease>>,
    RequestPath((id, name)): RequestPath<(String, String)>,
) -> Response {
    let mime = mime_guess::from_path(&name).first_or_octet_stream();
    let is_bridge = name == "cth-web.js";
    let bytes = tokio::task::spawn_blocking(move || release?.verified_asset(&id, &name)).await;
    let Ok(Some(bytes)) = bytes else {
        return (StatusCode::NOT_FOUND, [(header::CACHE_CONTROL, "no-store")]).into_response();
    };
    let mut response = Response::new(Body::from(bytes));
    if let Ok(value) = HeaderValue::from_str(mime.as_ref()) {
        response.headers_mut().insert(header::CONTENT_TYPE, value);
    }
    response.headers_mut().insert(
        header::CACHE_CONTROL,
        HeaderValue::from_static(if is_bridge {
            "no-store"
        } else {
            "public, max-age=31536000, immutable"
        }),
    );
    response
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{Router, body::to_bytes, http::Request, routing::get};
    use tower::ServiceExt;

    #[test]
    fn expires_only_old_snapshots_beyond_two_rollback_versions() {
        let base = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "web-expiry").unwrap();
        let web = base.0.join("web");
        fs::create_dir_all(web.join("assets")).unwrap();
        fs::create_dir_all(web.join("src")).unwrap();
        let mut ids = vec![];
        for n in 0..4 {
            fs::write(web.join("cth-web.js"), n.to_string()).unwrap();
            let release = WebRelease::prepare(&web, &base.0).unwrap();
            let dir = release.store.join(release.current);
            fs::File::options().write(true).open(dir.join(MANIFEST)).unwrap()
                .set_modified(std::time::UNIX_EPOCH + std::time::Duration::from_secs(100 + n)).unwrap();
            ids.push(dir);
        }
        assert!(!ids[0].exists());
        assert!(ids[1..].iter().all(|dir| dir.is_dir()));
    }

    #[tokio::test]
    async fn retained_releases_only_serve_bytes_matching_their_content_address() {
        let base = std::env::temp_dir().join(format!("office-web-release-{}", uuid::Uuid::new_v4()));
        let web = base.join("web");
        let state = base.join("state");
        fs::create_dir_all(web.join("assets")).unwrap();
        fs::create_dir_all(web.join("src")).unwrap();
        fs::write(web.join("cth-web.js"), "// bridge").unwrap();
        let asset_file = web.join("assets/main.js");
        fs::write(&asset_file, "// first").unwrap();
        let first = WebRelease::prepare(&web, &state).unwrap();
        fs::write(&asset_file, "// second").unwrap();
        let next = WebRelease::prepare(&web, &state).unwrap();
        assert_ne!(first.current, next.current);
        let old_path = format!("/office-static/{}/assets/main.js", first.current);
        let app = Router::new()
            .route("/office-static/{revision}/{*name}", get(asset))
            .layer(Extension(Some(next)));
        let request = || Request::get(&old_path).body(Body::empty()).unwrap();
        let old = app.clone().oneshot(request()).await.unwrap();
        assert_eq!(old.headers()[header::CACHE_CONTROL], "public, max-age=31536000, immutable");
        assert_eq!(to_bytes(old.into_body(), 100).await.unwrap(), "// first");
        fs::write(state.join("web-releases").join(first.current).join("assets/main.js"), "corrupt").unwrap();
        let corrupt = app.oneshot(request()).await.unwrap();
        assert_eq!(corrupt.status(), StatusCode::NOT_FOUND);
        assert_eq!(corrupt.headers()[header::CACHE_CONTROL], "no-store");
        fs::remove_dir_all(base).unwrap();
    }
}
