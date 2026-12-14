//! Manual update checks against the original publishers of bundled role skills.

use crate::routes_catalog_capabilities::{
    bundled_skill_source, installed_skill_revision, replace_staged_skill, skill_revision,
};
use crate::state::AppState;
use axum::{Json, extract::State, http::StatusCode};
use serde::{Deserialize, Serialize, de::DeserializeOwned};
use serde_json::{Value, json};
use sha1::{Digest, Sha1};
use std::{
    collections::{BTreeMap, HashSet},
    fs, io,
    path::{Path, PathBuf},
    time::Duration,
};

const GITHUB: &str = "https://github.com";
const GITHUB_API: &str = "https://api.github.com";
const GITHUB_RAW: &str = "https://raw.githubusercontent.com";
const MAX_GITHUB_RESPONSE: usize = 8 * 1024 * 1024;
const MAX_SKILL_BYTES: usize = 10 * 1024 * 1024;

mod external;
pub(crate) use external::{
    ExternalPin, already_installed, custom_install_skill, download_external, pin_external, valid_repository,
};

#[derive(Deserialize)]
pub(crate) struct SkillSources {
    publishers: Vec<Publisher>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Publisher {
    repository: String,
    branch: String,
    baseline_commit: String,
    skill_root: Option<String>,
    versions_path: Option<String>,
    skills: BTreeMap<String, Pin>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Pin {
    object: String,
    bundled_revision: String,
    path: Option<String>,
    baseline_commit: Option<String>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct SkillSource<'a> {
    url: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    versions_url: Option<String>,
    baseline_commit: &'a str,
    bundled_variant: bool,
}

impl Publisher {
    fn path(&self, name: &str, pin: &Pin) -> String {
        pin.path.clone().unwrap_or_else(|| {
            format!(
                "{}/{}",
                self.skill_root.as_deref().unwrap_or_default(),
                name
            )
        })
    }

    fn baseline_commit<'a>(&'a self, pin: &'a Pin) -> &'a str {
        pin.baseline_commit
            .as_deref()
            .unwrap_or(&self.baseline_commit)
    }
}

fn valid_path(path: &str) -> bool {
    path.split('/').all(|part| {
        !part.is_empty()
            && part != "."
            && part != ".."
            && part
                .bytes()
                .all(|b| b.is_ascii_alphanumeric() || b"._-".contains(&b))
    })
}

fn valid_hash(value: &str, length: usize) -> bool {
    value.len() == length && value.bytes().all(|byte| byte.is_ascii_hexdigit())
}

impl SkillSources {
    fn find(&self, name: &str) -> Option<(&Publisher, &Pin)> {
        self.publishers
            .iter()
            .find_map(|publisher| publisher.skills.get(name).map(|pin| (publisher, pin)))
    }

    pub(crate) fn read(resources: &Path) -> io::Result<Self> {
        let data = fs::read(resources.join("capabilities/skill-sources.json"))?;
        let sources: Self = serde_json::from_slice(&data)?;
        let mut repositories = HashSet::new();
        let mut names = HashSet::new();
        for publisher in &sources.publishers {
            let valid_publisher = valid_path(&publisher.repository)
                && publisher.repository.split('/').count() == 2
                && repositories.insert(&publisher.repository)
                && valid_path(&publisher.branch)
                && valid_hash(&publisher.baseline_commit, 40)
                && publisher.versions_path.as_deref().is_none_or(valid_path);
            let valid_skills = publisher.skills.iter().all(|(name, pin)| {
                md_core::repo_fs::is_safe_id(name)
                    && names.insert(name)
                    && valid_path(&publisher.path(name, pin))
                    && valid_hash(publisher.baseline_commit(pin), 40)
                    && valid_hash(&pin.object, 40)
                    && valid_hash(&pin.bundled_revision, 64)
            });
            if !valid_publisher || !valid_skills {
                return Err(io::Error::new(
                    io::ErrorKind::InvalidData,
                    "Invalid skill source manifest.",
                ));
            }
        }
        Ok(sources)
    }

    pub(crate) fn source(
        &self,
        name: &str,
        bundled_revision: Option<&str>,
    ) -> Option<SkillSource<'_>> {
        let (publisher, pin) = self.find(name)?;
        let root = format!("{GITHUB}/{}", publisher.repository);
        let path = publisher.path(name, pin);
        let kind = if path.ends_with("/SKILL.md") || path == "SKILL.md" {
            "blob"
        } else {
            "tree"
        };
        Some(SkillSource {
            url: format!("{root}/{kind}/{}/{path}", publisher.branch),
            versions_url: publisher
                .versions_path
                .as_ref()
                .map(|path| format!("{root}/blob/{}/{path}", publisher.branch)),
            baseline_commit: publisher.baseline_commit(pin),
            bundled_variant: bundled_revision != Some(pin.bundled_revision.as_str()),
        })
    }
}

#[derive(Deserialize)]
struct GitReference {
    object: GitObject,
}

#[derive(Deserialize)]
struct GitObject {
    sha: String,
}

#[derive(Deserialize)]
struct GitTree {
    truncated: bool,
    tree: Vec<GitEntry>,
}

#[derive(Clone, Deserialize)]
struct GitEntry {
    path: String,
    sha: String,
    mode: String,
    size: Option<usize>,
}

struct Snapshot {
    commit: String,
    objects: BTreeMap<String, GitEntry>,
}

fn github_client() -> Result<reqwest::Client, reqwest::Error> {
    reqwest::Client::builder()
        .user_agent("Duman-Office skill publisher")
        .redirect(reqwest::redirect::Policy::none())
        .connect_timeout(Duration::from_secs(4))
        .timeout(Duration::from_secs(8))
        .build()
}

async fn github_bytes(request: reqwest::RequestBuilder, limit: usize) -> anyhow::Result<Vec<u8>> {
    let mut response = request.send().await?.error_for_status()?;
    let mut bytes = Vec::new();
    while let Some(chunk) = response.chunk().await? {
        anyhow::ensure!(
            bytes.len() + chunk.len() <= limit,
            "GitHub response exceeded the size limit"
        );
        bytes.extend_from_slice(&chunk);
    }
    Ok(bytes)
}

async fn github_json<T: DeserializeOwned>(
    client: &reqwest::Client,
    url: String,
) -> anyhow::Result<T> {
    let bytes = github_bytes(client.get(url), MAX_GITHUB_RESPONSE).await?;
    Ok(serde_json::from_slice(&bytes)?)
}

async fn publisher_api_snapshot(
    client: &reqwest::Client,
    publisher: &Publisher,
) -> anyhow::Result<Snapshot> {
    let root = format!("{GITHUB_API}/repos/{}", publisher.repository);
    let reference: GitReference =
        github_json(client, format!("{root}/git/ref/heads/{}", publisher.branch)).await?;
    let commit = reference.object.sha;
    anyhow::ensure!(valid_hash(&commit, 40), "GitHub returned an invalid commit");
    let tree: GitTree =
        github_json(client, format!("{root}/git/trees/{commit}?recursive=1")).await?;
    anyhow::ensure!(!tree.truncated, "GitHub truncated the publisher tree");
    let objects = tree
        .tree
        .into_iter()
        .map(|entry| (entry.path.clone(), entry))
        .collect();
    Ok(Snapshot { commit, objects })
}

async fn publisher_snapshot(
    client: &reqwest::Client,
    publisher: &Publisher,
) -> anyhow::Result<Snapshot> {
    match publisher_api_snapshot(client, publisher).await {
        Err(error)
            if error
                .downcast_ref::<reqwest::Error>()
                .and_then(reqwest::Error::status)
                .is_some_and(|status| {
                    matches!(
                        status,
                        StatusCode::FORBIDDEN | StatusCode::TOO_MANY_REQUESTS
                    )
                }) =>
        {
            let (_, commit, entries) =
                md_git::github_publisher_tree(&publisher.repository, Some(&publisher.branch))
                    .await
                    .map_err(anyhow::Error::msg)?;
            anyhow::ensure!(
                valid_hash(&commit, 40),
                "Git returned an invalid publisher commit"
            );
            let objects = entries
                .into_iter()
                .map(|entry| {
                    (
                        entry.path.clone(),
                        GitEntry {
                            path: entry.path,
                            sha: entry.object,
                            mode: entry.mode,
                            size: None,
                        },
                    )
                })
                .collect();
            Ok(Snapshot { commit, objects })
        }
        result => result,
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
enum UpdateStatus {
    Current,
    UpdateAvailable,
    SourceMissing,
    CheckFailed,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct SkillUpdate {
    name: String,
    status: UpdateStatus,
    installed_version: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    upstream_commit: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    upstream_object: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    review_url: Option<String>,
}

fn publisher_updates(
    publisher: &Publisher,
    snapshot: Option<&Snapshot>,
    home: Option<&Path>,
) -> Vec<SkillUpdate> {
    publisher
        .skills
        .iter()
        .map(|(name, pin)| {
            let installed_version = home.and_then(|home| {
                installed_skill_revision(&home.join(".agents/skills").join(name))
                    .ok()
                    .flatten()
            });
            let installed = home
                .zip(installed_version.as_deref())
                .and_then(|(home, revision)| {
                    installed_publisher(home, name, revision).filter(|record| {
                        record.repository == publisher.repository
                            && record.path == publisher.path(name, pin)
                    })
                });
            let baseline_object = installed
                .as_ref()
                .map_or(pin.object.as_str(), |entry| &entry.object);
            let baseline_commit = installed
                .as_ref()
                .map_or(publisher.baseline_commit(pin), |entry| &entry.commit);
            let upstream = snapshot.and_then(|head| head.objects.get(&publisher.path(name, pin)));
            let status = match snapshot {
                Some(_) => match upstream {
                    Some(entry) if entry.sha == baseline_object => UpdateStatus::Current,
                    Some(_) => UpdateStatus::UpdateAvailable,
                    None => UpdateStatus::SourceMissing,
                },
                None => UpdateStatus::CheckFailed,
            };
            let review_url = snapshot
                .filter(|_| status == UpdateStatus::UpdateAvailable)
                .map(|head| {
                    format!(
                        "{GITHUB}/{}/compare/{}...{}",
                        publisher.repository, baseline_commit, head.commit
                    )
                });
            SkillUpdate {
                name: name.clone(),
                status,
                installed_version,
                upstream_commit: snapshot.map(|head| head.commit.clone()),
                upstream_object: upstream.map(|entry| entry.sha.clone()),
                review_url,
            }
        })
        .collect()
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct SkillUpdateCheck {
    checked_at_ms: u64,
    skills: Vec<SkillUpdate>,
}

pub(crate) async fn check_updates() -> Result<Json<SkillUpdateCheck>, StatusCode> {
    let resources =
        crate::routes_catalog::resources_root().ok_or(StatusCode::SERVICE_UNAVAILABLE)?;
    let mut sources = SkillSources::read(&resources).map_err(|error| {
        tracing::warn!(%error, "could not read bundled skill sources");
        StatusCode::SERVICE_UNAVAILABLE
    })?;
    let client = github_client().map_err(|_| StatusCode::SERVICE_UNAVAILABLE)?;
    let home = dirs::home_dir();
    let installed_home = home.clone();
    sources = tokio::task::spawn_blocking(move || {
        if let Some(home) = installed_home.as_deref() {
            external::append_sources(&mut sources, home);
        }
        sources
    })
    .await
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    use futures_util::{StreamExt, stream};
    let snapshots: Vec<_> = stream::iter(sources.publishers)
        .map(|publisher| {
            let client = client.clone();
            async move {
                let snapshot = publisher_snapshot(&client, &publisher).await.inspect_err(|error| {
                    tracing::warn!(repository = publisher.repository, %error, "skill publisher check failed");
                }).ok();
                (publisher, snapshot)
            }
        }).buffered(5).collect().await;
    let skills = tokio::task::spawn_blocking(move || {
        snapshots
            .iter()
            .flat_map(|(publisher, snapshot)| {
                publisher_updates(publisher, snapshot.as_ref(), home.as_deref())
            })
            .collect()
    })
    .await
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok(Json(SkillUpdateCheck {
        checked_at_ms: md_core::time::now_ms(),
        skills,
    }))
}

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct InstalledPublisher {
    repository: String,
    path: String,
    commit: String,
    object: String,
    previous_version: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    branch: Option<String>,
}

impl InstalledPublisher {
    pub(crate) fn external_source(&self) -> Option<SkillSource<'_>> {
        let branch = self.branch.as_ref()?;
        let kind = if self.path == "SKILL.md" {
            "blob"
        } else {
            "tree"
        };
        Some(SkillSource {
            url: format!("{GITHUB}/{}/{kind}/{branch}/{}", self.repository, self.path),
            versions_url: None,
            baseline_commit: &self.commit,
            bundled_variant: false,
        })
    }
}

fn revision_record(home: &Path, name: &str, version: &str) -> PathBuf {
    home.join(".agents/office-skill-revisions")
        .join(name)
        .join(format!("{version}.json"))
}

pub(crate) fn installed_publisher(
    home: &Path,
    name: &str,
    version: &str,
) -> Option<InstalledPublisher> {
    if !md_core::repo_fs::is_safe_id(name) || !valid_hash(version, 64) {
        return None;
    }
    let data = fs::read(revision_record(home, name, version)).ok()?;
    let record: InstalledPublisher = serde_json::from_slice(&data).ok()?;
    (external::valid_repository(&record.repository)
        && valid_path(&record.path)
        && record.branch.as_deref().is_none_or(valid_path)
        && record
            .previous_version
            .as_deref()
            .is_none_or(|version| valid_hash(version, 64))
        && valid_hash(&record.object, 40)
        && valid_hash(&record.commit, 40))
    .then_some(record)
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct ApplyUpstream {
    name: String,
    commit: String,
    object: String,
    expected_version: Option<String>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct RollbackUpstream {
    name: String,
    expected_version: String,
}

fn write_result(result: Result<String, String>) -> Json<Value> {
    match result {
        Ok(version) => Json(json!({ "ok": true, "version": version, "restartAgents": true })),
        Err(error) => Json(json!({ "ok": false, "error": error })),
    }
}

fn git_blob_hash(bytes: &[u8]) -> String {
    let mut digest = Sha1::new();
    digest.update(format!("blob {}\0", bytes.len()));
    digest.update(bytes);
    format!("{:x}", digest.finalize())
}

fn skill_files(snapshot: &Snapshot, path: &str) -> anyhow::Result<Vec<(String, GitEntry)>> {
    let root = snapshot
        .objects
        .get(path)
        .ok_or_else(|| anyhow::anyhow!("Skill is missing upstream."))?;
    let prefix = format!("{path}/");
    let mut files = Vec::new();
    let mut size = 0usize;
    let mut count = 1;
    let mut names = HashSet::new();
    for (relative, entry) in snapshot.objects.iter().filter_map(|(key, entry)| {
        if key == path && root.mode != "040000" {
            Some(("SKILL.md", entry))
        } else {
            key.strip_prefix(&prefix).map(|relative| (relative, entry))
        }
    }) {
        count += 1;
        anyhow::ensure!(
            count <= 500 && relative.split('/').count() <= 32,
            "Skill exceeds tree limits."
        );
        anyhow::ensure!(
            valid_path(relative)
                && !relative
                    .split('/')
                    .any(|part| part.eq_ignore_ascii_case(".git"))
                && names.insert(relative.to_ascii_lowercase()),
            "Publisher skill has an unsupported file path."
        );
        if entry.mode == "040000" {
            continue;
        }
        anyhow::ensure!(
            matches!(entry.mode.as_str(), "100644" | "100755") && valid_hash(&entry.sha, 40),
            "Publisher skill contains a link or unsupported file."
        );
        size = size.saturating_add(entry.size.unwrap_or_default());
        anyhow::ensure!(size <= MAX_SKILL_BYTES, "Skill exceeds size limit.");
        files.push((relative.to_string(), entry.clone()));
    }
    anyhow::ensure!(
        files.iter().any(|(relative, _)| relative == "SKILL.md"),
        "Publisher skill has no SKILL.md."
    );
    Ok(files)
}

struct DownloadedFile {
    relative: String,
    bytes: Vec<u8>,
    executable: bool,
}

async fn download_skill(
    client: &reqwest::Client,
    repository: &str,
    commit: &str,
    files: Vec<(String, GitEntry)>,
) -> anyhow::Result<Vec<DownloadedFile>> {
    tokio::time::timeout(Duration::from_secs(30), async {
        let mut remaining = MAX_SKILL_BYTES;
        let mut downloaded = Vec::with_capacity(files.len());
        for (relative, entry) in files {
            // Fetch by immutable commit and verify against the tree's blob ID.
            let url = format!("{GITHUB_RAW}/{repository}/{commit}/{}", entry.path);
            let limit = remaining.min(entry.size.unwrap_or(remaining));
            let bytes = github_bytes(client.get(url), limit).await?;
            anyhow::ensure!(
                git_blob_hash(&bytes) == entry.sha,
                "Publisher file did not match its Git object."
            );
            remaining -= bytes.len();
            downloaded.push(DownloadedFile {
                relative,
                bytes,
                executable: entry.mode == "100755",
            });
        }
        Ok(downloaded)
    })
    .await?
}

fn skill_name(markdown: &str) -> Option<&str> {
    let mut lines = markdown.lines();
    if lines.next()?.trim() != "---" {
        return None;
    }
    let end = lines.clone().position(|line| line.trim() == "---")?;
    lines.take(end).find_map(|line| {
        line.strip_prefix("name:")
            .map(|name| name.trim().trim_matches(['"', '\'']))
    })
}

fn write_download(staging: &Path, files: Vec<DownloadedFile>) -> io::Result<()> {
    use std::io::Write;
    fs::create_dir(staging)?;
    for file in files {
        let destination = staging.join(file.relative);
        if let Some(parent) = destination.parent() {
            fs::create_dir_all(parent)?;
        }
        fs::OpenOptions::new()
            .write(true)
            .create_new(true)
            .open(&destination)?
            .write_all(&file.bytes)?;
        #[cfg(unix)]
        if file.executable {
            use std::os::unix::fs::PermissionsExt;
            fs::set_permissions(&destination, fs::Permissions::from_mode(0o755))?;
        }
    }
    Ok(())
}

fn promote_download(
    home: &Path,
    bundle: Option<&Path>,
    request: ApplyUpstream,
    mut record: InstalledPublisher,
    files: Vec<DownloadedFile>,
) -> Result<String, String> {
    let root = home.join(".agents/skills");
    let target = root.join(&request.name);
    let current = installed_skill_revision(&target)?;
    if current != request.expected_version {
        return Err("The installed skill changed. Refresh and review it before updating.".into());
    }
    fs::create_dir_all(&root).map_err(|e| e.to_string())?;
    let staging = root.join(format!(
        ".{}.install-{}",
        request.name,
        uuid::Uuid::new_v4()
    ));
    let result = (|| {
        write_download(&staging, files).map_err(|e| e.to_string())?;
        let markdown = fs::read_to_string(staging.join("SKILL.md")).map_err(|e| e.to_string())?;
        let expected_name = match bundle {
            Some(bundle) => {
                let previous_markdown =
                    fs::read_to_string(bundle.join("SKILL.md")).map_err(|e| e.to_string())?;
                skill_name(&previous_markdown)
                    .unwrap_or(&request.name)
                    .to_string()
            }
            None => request.name.clone(),
        };
        if skill_name(&markdown) != Some(expected_name.as_str()) {
            return Err("The publisher changed this skill's identity.".into());
        }
        let version = skill_revision(&staging, None).map_err(|e| e.to_string())?;
        let previous = match (&current, bundle) {
            (None, Some(bundle)) => Some(skill_revision(bundle, None).map_err(|e| e.to_string())?),
            _ => current.clone(),
        };
        if previous.as_deref() == Some(version.as_str()) {
            return Err("The publisher files match the current skill contents.".into());
        }
        record.previous_version = previous;
        let record_path = revision_record(home, &request.name, &version);
        let data = serde_json::to_value(record).map_err(|e| e.to_string())?;
        // Prepare the provenance by digest before making these bytes visible.
        md_core::repo_fs::atomic_write_json(&record_path, &data).map_err(|e| e.to_string())?;
        if current.is_none()
            && let Some(bundle) = bundle
        {
            // A worker may already have mirrored the bundled fallback.
            let backup = root.join(format!(".{}.backup-{}", request.name, uuid::Uuid::new_v4()));
            if let Err(error) = skill_revision(bundle, Some(&backup)) {
                let _ = fs::remove_dir_all(backup);
                return Err(error.to_string());
            }
        }
        replace_staged_skill(&root, &request.name, &staging, current.is_some())?;
        Ok(version)
    })();
    let _ = fs::remove_dir_all(staging);
    result
}

fn rollback_download(home: &Path, request: RollbackUpstream) -> Result<String, String> {
    let root = home.join(".agents/skills");
    let current = installed_skill_revision(&root.join(&request.name))?;
    if current.as_deref() != Some(&request.expected_version) {
        return Err("The installed skill changed. Refresh before restoring it.".into());
    }
    let record = installed_publisher(home, &request.name, &request.expected_version)
        .ok_or_else(|| "This skill has no publisher revision to restore.".to_string())?;
    let previous = record
        .previous_version
        .as_deref()
        .ok_or_else(|| "This skill has no previous revision to restore.".to_string())?;
    let prefix = format!(".{}.backup-", request.name);
    let backup = fs::read_dir(&root)
        .map_err(|e| e.to_string())?
        .flatten()
        .filter(|entry| entry.file_name().to_string_lossy().starts_with(&prefix))
        .map(|entry| entry.path())
        .find(|path| installed_skill_revision(path).ok().flatten().as_deref() == Some(previous))
        .ok_or_else(|| "The previous skill revision could not be found.".to_string())?;
    let staging = root.join(format!(
        ".{}.restore-{}",
        request.name,
        uuid::Uuid::new_v4()
    ));
    let result = (|| {
        let version = skill_revision(&backup, Some(&staging)).map_err(|e| e.to_string())?;
        if version != previous {
            return Err("The backup changed while restoring the skill.".into());
        }
        if let Some(mut restored) = installed_publisher(home, &request.name, previous) {
            restored.previous_version = None;
            let data = serde_json::to_value(restored).map_err(|e| e.to_string())?;
            md_core::repo_fs::atomic_write_json(
                &revision_record(home, &request.name, previous),
                &data,
            )
            .map_err(|e| e.to_string())?;
        }
        replace_staged_skill(&root, &request.name, &staging, true)?;
        Ok(version)
    })();
    let _ = fs::remove_dir_all(staging);
    result
}

async fn checked_download(
    request: &ApplyUpstream,
    publisher: &Publisher,
    pin: &Pin,
    branch: Option<String>,
) -> Result<(InstalledPublisher, Vec<DownloadedFile>), String> {
    let client = github_client().map_err(|e| e.to_string())?;
    let snapshot = publisher_snapshot(&client, publisher).await
        .map_err(|e| {
            tracing::warn!(%e, repository = publisher.repository, "could not verify publisher revision");
            "The publisher could not be reached. Try again after Refresh.".to_string()
        })?;
    let path = publisher.path(&request.name, pin);
    if snapshot.commit != request.commit
        || !snapshot
            .objects
            .get(&path)
            .is_some_and(|entry| entry.sha == request.object)
    {
        return Err(
            "The publisher revision changed. Refresh and review the new comparison.".into(),
        );
    }
    let files = skill_files(&snapshot, &path).map_err(|e| e.to_string())?;
    let files = download_skill(&client, &publisher.repository, &snapshot.commit, files).await.map_err(|e| {
        tracing::warn!(%e, repository = publisher.repository, "could not download publisher revision");
        "The publisher files could not be verified and downloaded.".to_string()
    })?;
    Ok((
        InstalledPublisher {
            repository: publisher.repository.clone(),
            path,
            commit: request.commit.clone(),
            object: request.object.clone(),
            previous_version: None,
            branch,
        },
        files,
    ))
}

pub(crate) async fn apply_upstream(
    State(state): State<AppState>,
    Json(request): Json<ApplyUpstream>,
) -> Json<Value> {
    if !md_core::repo_fs::is_safe_id(&request.name)
        || !valid_hash(&request.commit, 40)
        || !valid_hash(&request.object, 40)
        || !request
            .expected_version
            .as_deref()
            .is_none_or(|version| valid_hash(version, 64))
    {
        return write_result(Err("Invalid skill revision.".into()));
    }
    let Some(home) = dirs::home_dir() else {
        return write_result(Err("User home directory is unavailable.".into()));
    };
    let Some(resources) = crate::routes_catalog::resources_root() else {
        return write_result(Err("Bundled skills are unavailable.".into()));
    };
    let bundle = bundled_skill_source(&resources, &request.name);
    let Ok(sources) = SkillSources::read(&resources) else {
        return write_result(Err("Skill publishers are unavailable.".into()));
    };
    let external = if bundle.is_none() {
        request
            .expected_version
            .as_deref()
            .and_then(|version| installed_publisher(&home, &request.name, version))
            .and_then(|record| external::publisher(&request.name, record))
    } else {
        None
    };
    let Some((publisher, pin)) = sources.find(&request.name).or_else(|| {
        external.as_ref().and_then(|publisher| {
            publisher
                .skills
                .get(&request.name)
                .map(|pin| (publisher, pin))
        })
    }) else {
        return write_result(Err("This skill has no tracked publisher.".into()));
    };
    let branch = external.as_ref().map(|publisher| publisher.branch.clone());
    let (record, files) = match checked_download(&request, publisher, pin, branch).await {
        Ok(download) => download,
        Err(error) => return write_result(Err(error)),
    };
    crate::error::run_blocking_json(move || {
        let _lock = state.config.lock();
        write_result(promote_download(
            &home,
            bundle.as_deref(),
            request,
            record,
            files,
        ))
    })
    .await
}

pub(crate) async fn rollback_upstream(
    State(state): State<AppState>,
    Json(request): Json<RollbackUpstream>,
) -> Json<Value> {
    if !md_core::repo_fs::is_safe_id(&request.name) || !valid_hash(&request.expected_version, 64) {
        return write_result(Err("Invalid skill revision.".into()));
    }
    let Some(home) = dirs::home_dir() else {
        return write_result(Err("User home directory is unavailable.".into()));
    };
    crate::error::run_blocking_json(move || {
        let _lock = state.config.lock();
        write_result(rollback_download(&home, request))
    })
    .await
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn publisher_files_match_git_objects_and_exclude_links_and_other_skills() {
        let blob = "ce013625030ba8dba906f756967f9e9ca394464a";
        assert_eq!(git_blob_hash(b"hello\n"), blob);
        let entry = |mode: &str| GitEntry {
            path: String::new(),
            sha: blob.into(),
            mode: mode.into(),
            size: Some(6),
        };
        let mut snapshot = Snapshot {
            commit: "a".repeat(40),
            objects: BTreeMap::from([
                ("skills/example".into(), entry("040000")),
                ("skills/example/SKILL.md".into(), entry("100644")),
                ("skills/example-other/SKILL.md".into(), entry("100644")),
            ]),
        };
        let files = skill_files(&snapshot, "skills/example").unwrap();
        assert_eq!(files.len(), 1);
        assert_eq!(files[0].0, "SKILL.md");
        snapshot
            .objects
            .insert("skills/example/reference.md".into(), entry("120000"));
        assert!(skill_files(&snapshot, "skills/example").is_err());
    }

    #[test]
    fn approval_persists_provenance_and_rollback_restores_shared_and_mirrored_files() {
        let temp = std::env::temp_dir().join(format!("md-publisher-{}", uuid::Uuid::new_v4()));
        let bundle = temp.join("bundle");
        let home = temp.join("home");
        let mirror = temp.join("mirror");
        fs::create_dir_all(&bundle).unwrap();
        let old = "---\nname: example\n---\nOriginal bundle";
        let new = "---\nname: example\n---\nPublisher revision";
        fs::write(bundle.join("SKILL.md"), old).unwrap();
        let baseline = skill_revision(&bundle, Some(&mirror)).unwrap();
        let request = |expected_version| ApplyUpstream {
            name: "example".into(),
            commit: "b".repeat(40),
            object: "c".repeat(40),
            expected_version,
        };
        let record = || InstalledPublisher {
            repository: "owner/repo".into(),
            path: "skills/example".into(),
            commit: "b".repeat(40),
            object: "c".repeat(40),
            previous_version: None,
            branch: None,
        };
        let files = || {
            vec![DownloadedFile {
                relative: "SKILL.md".into(),
                bytes: new.as_bytes().to_vec(),
                executable: false,
            }]
        };
        let target = home.join(".agents/skills/example");
        assert!(
            promote_download(
                &home,
                Some(&bundle),
                request(Some(baseline.clone())),
                record(),
                files()
            )
            .is_err()
        );
        assert!(!target.exists());
        let version =
            promote_download(&home, Some(&bundle), request(None), record(), files()).unwrap();
        let saved = installed_publisher(&home, "example", &version).unwrap();
        assert_eq!(saved.commit, "b".repeat(40));
        assert_eq!(saved.previous_version.as_deref(), Some(baseline.as_str()));
        assert!(promote_download(&home, Some(&bundle), request(None), record(), files()).is_err());
        crate::routes_catalog_capabilities::refresh_shared_skill_mirror(&target, &mirror);
        assert_eq!(fs::read_to_string(mirror.join("SKILL.md")).unwrap(), new);
        assert_eq!(
            rollback_download(
                &home,
                RollbackUpstream {
                    name: "example".into(),
                    expected_version: version,
                }
            )
            .unwrap(),
            baseline
        );
        crate::routes_catalog_capabilities::refresh_shared_skill_mirror(&target, &mirror);
        assert_eq!(fs::read_to_string(mirror.join("SKILL.md")).unwrap(), old);
        assert!(installed_publisher(&home, "example", &baseline).is_none());
        fs::remove_dir_all(temp).unwrap();
    }

    #[test]
    fn checks_the_pinned_object_and_reports_missing_or_failed_sources() {
        let commit = "0123456789abcdef0123456789abcdef01234567".to_string();
        let old = "1111111111111111111111111111111111111111";
        let mut publisher = Publisher {
            repository: "owner/repo".into(),
            branch: "main".into(),
            baseline_commit: old.into(),
            skill_root: Some("skills".into()),
            versions_path: None,
            skills: BTreeMap::new(),
        };
        for name in ["changed", "missing", "unchanged"] {
            publisher.skills.insert(
                name.into(),
                Pin {
                    object: old.into(),
                    bundled_revision: "0".repeat(64),
                    path: None,
                    baseline_commit: None,
                },
            );
        }
        let entry = |sha: String| GitEntry {
            path: String::new(),
            sha,
            mode: "040000".into(),
            size: None,
        };
        let snapshot = Snapshot {
            commit: commit.clone(),
            objects: BTreeMap::from([
                ("skills/changed".into(), entry("2".repeat(40))),
                ("skills/unchanged".into(), entry(old.into())),
                ("unrelated.txt".into(), entry("3".repeat(40))),
            ]),
        };
        let rows = publisher_updates(&publisher, Some(&snapshot), None);
        assert_eq!(rows[0].status, UpdateStatus::UpdateAvailable);
        assert_eq!(
            rows[0].review_url.as_deref(),
            Some(format!("https://github.com/owner/repo/compare/{old}...{commit}").as_str())
        );
        assert_eq!(rows[1].status, UpdateStatus::SourceMissing);
        assert_eq!(rows[2].status, UpdateStatus::Current);
        assert!(publisher_updates(&publisher, None, None).iter().all(|row| {
            row.status == UpdateStatus::CheckFailed
                && row.upstream_commit.is_none()
                && row.review_url.is_none()
        }));
    }
}
