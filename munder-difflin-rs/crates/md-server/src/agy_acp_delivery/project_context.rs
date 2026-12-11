use crate::{error::ApiError, routes_workspaces::is_app_or_floor_dir, state::AppState};
use md_core::repo_fs::{open_nofollow_read, safe_resolve};
use md_providers::antigravity_acp::AcpTextResource;
use serde::{Deserialize, Serialize};
use serde_json::Value;
use sha2::{Digest, Sha256};
use std::{
    collections::HashSet,
    fs,
    io::Read,
    path::{Path, PathBuf},
};

const MAX_FILES: usize = 4;
const MAX_BYTES: usize = 32 * 1024;
const CHANGED: &str = "The approved project files or assigned project changed. Create a new direct ticket to approve the current files.";

#[derive(Clone, Copy, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub(crate) enum ProjectFileAccess {
    #[default]
    Embedded,
    NativeRead,
}

#[derive(Serialize, Deserialize)]
pub(crate) struct ProjectGrant {
    task: String,
    agent: String,
    workspace: PathBuf,
    #[serde(default)]
    access: ProjectFileAccess,
    files: Vec<FileGrant>,
}

#[derive(Serialize, Deserialize)]
struct FileGrant {
    path: String,
    sha256: String,
}

impl ProjectGrant {
    pub(crate) fn prepare(
        state: &AppState,
        task: &str,
        agent: &str,
        workspace: Option<&Path>,
        paths: &[String],
        access: ProjectFileAccess,
    ) -> Result<Option<Self>, ApiError> {
        if access == ProjectFileAccess::NativeRead && !cfg!(unix) {
            return Err(ApiError::bad_request(
                "acp_native_read_platform",
                "Native Agy reads require a Unix Office host.",
            ));
        }
        if paths.is_empty() {
            if access == ProjectFileAccess::NativeRead {
                return Err(ApiError::bad_request(
                    "acp_project_files_required",
                    "Select project files for native reading.",
                ));
            }
            return Ok(None);
        }
        let invalid = |message: &str| ApiError::bad_request("invalid_acp_project_files", message);
        let workspace = workspace
            .ok_or_else(|| invalid("Assign the resident to a project before attaching files."))?;
        if !is_project(state, workspace) {
            return Err(invalid(
                "Attach files from the resident's assigned project.",
            ));
        }
        if paths.len() > MAX_FILES || paths.iter().collect::<HashSet<_>>().len() != paths.len() {
            return Err(invalid("Select up to four distinct project files."));
        }
        let mut remaining = MAX_BYTES;
        let mut files = Vec::with_capacity(paths.len());
        for path in paths {
            let content = read_file(state, workspace, path, &mut remaining).map_err(invalid)?;
            files.push(FileGrant {
                path: path.clone(),
                sha256: fingerprint(&content),
            });
        }
        Ok(Some(Self {
            task: task.into(),
            agent: agent.into(),
            workspace: workspace.into(),
            access,
            files,
        }))
    }

    pub(crate) fn record(&self, state: &AppState, receipt: &str) -> Result<(), ApiError> {
        let error = || {
            ApiError::internal(
                "acp_project_grant",
                "Office could not save the approved project files.",
            )
        };
        let value = serde_json::to_value(self).map_err(|_| error())?;
        let db = state.db.lock();
        let key = grant_key(receipt);
        db.set_kv(&key, &value).map_err(|_| error())?;
        if db.get_kv(&key).map_err(|_| error())? != Some(value) {
            return Err(error());
        }
        Ok(())
    }
}

pub(super) struct ApprovedFile {
    relative_path: String,
    text: String,
}

impl ApprovedFile {
    pub(super) fn into_resource(self) -> Result<AcpTextResource, String> {
        let mut uri = url::Url::parse("office-project:///").map_err(|_| CHANGED)?;
        uri.path_segments_mut()
            .map_err(|_| CHANGED)?
            .pop_if_empty()
            .extend(self.relative_path.split('/'));
        Ok(AcpTextResource {
            uri: uri.into(),
            text: self.text,
        })
    }
}

pub(super) fn stage_read_only(
    cwd: &Path,
    files: Vec<ApprovedFile>,
) -> std::io::Result<Vec<PathBuf>> {
    let snapshot = cwd.join("project-files");
    fs::create_dir(&snapshot)?;
    files
        .into_iter()
        .map(|file| {
            let path = snapshot.join(file.relative_path);
            let directory = path.parent().ok_or(std::io::ErrorKind::InvalidInput)?;
            fs::create_dir_all(directory)?;
            fs::write(&path, file.text)?;
            let mut permissions = fs::metadata(&path)?.permissions();
            permissions.set_readonly(true);
            fs::set_permissions(&path, permissions)?;
            Ok(path)
        })
        .collect()
}

pub(super) fn approved_files_for(
    state: &AppState,
    task: &str,
    agent: &str,
    receipt: &str,
    workspace: Option<&Path>,
    paths: &Value,
    access: ProjectFileAccess,
) -> Result<Vec<ApprovedFile>, String> {
    let approved = state
        .db
        .lock()
        .get_kv(&grant_key(receipt))
        .map_err(|_| "Office could not read the project file approval.")?;
    let paths = Vec::<String>::deserialize(paths).map_err(|_| CHANGED)?;
    let approved = approved.ok_or(CHANGED)?;
    let grant = ProjectGrant::deserialize(approved).map_err(|_| CHANGED)?;
    if grant.task != task
        || grant.agent != agent
        || workspace != Some(grant.workspace.as_path())
        || grant.access != access
        || grant.files.len() > MAX_FILES
        || !grant.files.iter().map(|file| &file.path).eq(&paths)
        || !is_project(state, &grant.workspace)
    {
        return Err(CHANGED.into());
    }
    let mut remaining = MAX_BYTES;
    grant
        .files
        .into_iter()
        .map(|file| {
            let text = read_file(state, &grant.workspace, &file.path, &mut remaining)
                .map_err(|_| CHANGED)?;
            if fingerprint(&text) != file.sha256 {
                return Err(CHANGED.into());
            }
            Ok(ApprovedFile {
                relative_path: file.path,
                text,
            })
        })
        .collect()
}

fn grant_key(receipt: &str) -> String {
    format!("agy.acp.project:{receipt}")
}

fn is_project(state: &AppState, workspace: &Path) -> bool {
    workspace.is_dir()
        && workspace.canonicalize().ok().as_deref() == Some(workspace)
        && state.mounted_floor_path(workspace).is_ok()
        && !is_app_or_floor_dir(workspace, &state.config.lock().read(), &state.data_dir)
}

fn read_file(
    state: &AppState,
    root: &Path,
    raw: &str,
    remaining: &mut usize,
) -> Result<String, &'static str> {
    let invalid =
        "Select regular project files using relative paths without hidden folders or symlinks.";
    if raw.contains('\\')
        || raw.len() > 512
        || raw
            .split('/')
            .any(|part| part.is_empty() || part.starts_with('.'))
    {
        return Err(invalid);
    }
    let path = safe_resolve(root.to_str().ok_or(invalid)?, raw)
        .filter(|path| path == &root.join(raw) && path != root)
        .filter(|path| state.mounted_floor_path(path).is_ok())
        .filter(|path| !is_app_or_floor_dir(path, &state.config.lock().read(), &state.data_dir))
        .ok_or(invalid)?;
    let mut bytes = Vec::new();
    open_nofollow_read(&path)
        .map_err(|_| invalid)?
        .take(*remaining as u64 + 1)
        .read_to_end(&mut bytes)
        .map_err(|_| invalid)?;
    *remaining = remaining
        .checked_sub(bytes.len())
        .ok_or("Attach at most 32 KiB of project text in total.")?;
    if bytes.contains(&0) {
        return Err("Select UTF-8 text files.");
    }
    String::from_utf8(bytes).map_err(|_| "Select UTF-8 text files.")
}

fn fingerprint(content: &str) -> String {
    format!("{:x}", Sha256::digest(content.as_bytes()))
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;
    use std::fs;

    #[test]
    fn attachment_approval_is_bound_to_the_exact_assignment_files_and_bytes() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("acp-project-grant");
        let root = home.join("hive/projects/fixture");
        fs::create_dir_all(&root).unwrap();
        let root = root.canonicalize().unwrap();
        fs::write(root.join("notes.txt"), "approved content").unwrap();
        let paths = vec!["notes.txt".to_owned()];
        let grant = ProjectGrant::prepare(
            &state,
            "card",
            "resident",
            Some(&root),
            &paths,
            ProjectFileAccess::Embedded,
        )
        .unwrap()
        .unwrap();
        grant.record(&state, "assignment-test").unwrap();
        let load = |task, agent, receipt, workspace, files| {
            approved_files_for(
                &state,
                task,
                agent,
                receipt,
                workspace,
                files,
                ProjectFileAccess::Embedded,
            )
        };
        let request = json!(paths);
        let changed_request = json!(["changed.txt"]);
        assert!(load("card", "resident", "forged", Some(&root), &request).is_err());
        assert!(
            load(
                "other",
                "resident",
                "assignment-test",
                Some(&root),
                &request
            )
            .is_err()
        );
        assert!(load("card", "other", "assignment-test", Some(&root), &request).is_err());
        assert!(load("card", "resident", "assignment-test", Some(&home), &request).is_err());
        assert!(
            load(
                "card",
                "resident",
                "assignment-test",
                Some(&root),
                &changed_request
            )
            .is_err()
        );
        assert!(
            approved_files_for(
                &state,
                "card",
                "resident",
                "assignment-test",
                Some(&root),
                &request,
                ProjectFileAccess::NativeRead
            )
            .is_err()
        );
        #[cfg(unix)]
        {
            let files = load("card", "resident", "assignment-test", Some(&root), &request).unwrap();
            let scratch = dir.join("scratch");
            fs::create_dir(&scratch).unwrap();
            let staged = stage_read_only(&scratch, files).unwrap();
            assert_eq!(staged[0], scratch.join("project-files/notes.txt"));
            assert_eq!(fs::read_to_string(&staged[0]).unwrap(), "approved content");
            assert!(fs::metadata(&staged[0]).unwrap().permissions().readonly());
        }
        let resource = load("card", "resident", "assignment-test", Some(&root), &request)
            .unwrap()
            .pop()
            .unwrap()
            .into_resource()
            .unwrap();
        assert_eq!(resource.uri, "office-project:///notes.txt");
        fs::write(root.join("notes.txt"), "new content").unwrap();
        assert!(load("card", "resident", "assignment-test", Some(&root), &request).is_err());
        fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn attachment_approval_rejects_private_paths_and_excess_content() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("acp-project-paths");
        let root = home.join("hive/projects/fixture");
        fs::create_dir_all(&root).unwrap();
        let root = root.canonicalize().unwrap();
        fs::write(root.join(".hidden"), "private").unwrap();
        fs::write(root.join("large.txt"), "x".repeat(MAX_BYTES + 1)).unwrap();
        let check = |path: &str| {
            ProjectGrant::prepare(
                &state,
                "card",
                "resident",
                Some(&root),
                &[path.into()],
                ProjectFileAccess::Embedded,
            )
        };
        for path in [
            "../other.txt",
            "/tmp/other.txt",
            ".hidden",
            "large.txt",
            "missing.txt",
        ] {
            assert!(check(path).is_err(), "{path}");
        }
        #[cfg(unix)]
        {
            let outside = dir.join("outside.txt");
            fs::write(&outside, "outside").unwrap();
            std::os::unix::fs::symlink(outside, root.join("link.txt")).unwrap();
            assert!(check("link.txt").is_err());
        }
        fs::remove_dir_all(dir).unwrap();
    }
}
