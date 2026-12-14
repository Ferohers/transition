//! Managed agent workspaces and the shared brand kit under `<hive>/projects`.
//!
//! Every agent gets its own private folder so agents never share provider
//! config (`.agents/`, hooks, MCP lists) or per-folder transcripts. The folder
//! lives under the one safe root (`<harness_home>/hive/projects`), which is the
//! directory bind-mounted into Docker, and is tagged with a marker file so
//! cleanup can only ever touch folders this module created.

use crate::manager::{in_hive_projects, project_folder_name};
use serde_json::{Value, json};
use std::{
    collections::HashSet,
    fs, io,
    io::Write,
    path::{Path, PathBuf},
};

/// Marker written into every managed workspace.
pub const MARKER: &str = ".md-workspace.json";
/// Shared, pre-created brand kit folder (`<hive>/projects/brandkit`).
pub const BRANDKIT_DIR: &str = "brandkit";
/// Sentinel `cwd` meaning "pick a safe private folder for me".
pub const AUTO_CWD: &str = "@auto";
const TRASH_DIR: &str = ".trash";
pub const BRANDKIT_SUBDIRS: [&str; 5] = ["logo", "colors", "fonts", "guidelines", "assets"];
const BRANDKIT_INITIALIZED: &str = ".md-brandkit-initialized";
const BRANDKIT_README: &str = "# Brand kit\n\n\
Manage these shared brand references in Office Settings → Brand Kit. Open the starter documents and replace the sample values with approved brand decisions before using them in a brief.\n\n\
- `logo/` logo files (SVG or PNG, light and dark versions)\n\
- `colors/` palette (a `palette.md` or `colors.json`)\n\
- `fonts/` font files or a `fonts.md` naming them\n\
- `guidelines/` brand guidelines, voice and tone, PDFs\n\
- `assets/` other approved images and templates\n\n\
The brand designer maintains this folder; other agents only read from it.\n";

const BRANDKIT_STARTER_FILES: [(&str, &str); 3] = [
    (
        "colors/palette.md",
        "# Brand Color Palette (Starter Template)\n\n\
> Replace these placeholders with your official brand colors, or ask your Brand Designer to populate this file from your website/logo.\n\n\
- **Primary:** `#111827` (TBD)\n\
- **Secondary / Accent:** `#2563EB` (TBD)\n\
- **Surface / Background:** `#FFFFFF` (Light) / `#0F172A` (Dark)\n\
- **Text:** `#111827` (Primary) / `#6B7280` (Muted)\n",
    ),
    (
        "fonts/fonts.md",
        "# Brand Typography (Starter Template)\n\n\
> Replace with your brand font families, weights, and fallback stacks.\n\n\
- **Headings / Display:** Inter, system-ui, sans-serif (TBD)\n\
- **Body:** Inter, system-ui, sans-serif (TBD)\n\
- **Monospace / Code:** JetBrains Mono, ui-monospace, monospace (TBD)\n",
    ),
    (
        "guidelines/voice-and-tone.md",
        "# Brand Voice & Tone (Starter Template)\n\n\
> Define how your brand speaks across marketing, product UI, and customer communications.\n\n\
- **Brand Name:** TBD\n\
- **Tagline / Positioning:** TBD\n\
- **Audience:** TBD\n\
- **Tone Principles:** Clear, direct, trustworthy (update to match your brand)\n\
- **Avoid:** Jargon, filler, unverified claims\n",
    ),
];

/// True when `raw` asks for an automatically chosen private folder.
pub fn is_auto_cwd(raw: &str) -> bool {
    let t = raw.trim();
    t.is_empty() || t.eq_ignore_ascii_case(AUTO_CWD)
}

pub const AGENTS_PROJECTS_DIR: &str = "agents";

pub fn projects_dir(hive_root: &Path) -> PathBuf {
    hive_root.join("projects")
}

pub fn agent_workspaces_dir(hive_root: &Path) -> PathBuf {
    projects_dir(hive_root).join(AGENTS_PROJECTS_DIR)
}

pub fn brandkit_dir(hive_root: &Path) -> PathBuf {
    projects_dir(hive_root).join(BRANDKIT_DIR)
}

/// Grants name individual files under the kit's existing content folders.
pub fn validate_brand_kit_writes(paths: &[String]) -> Result<Vec<String>, &'static str> {
    use std::path::Component;
    let mut files = Vec::new();
    for raw in paths {
        let path = Path::new(raw.trim());
        let mut parts = path.components();
        let allowed = matches!(parts.next(), Some(Component::Normal(folder))
            if folder.to_str().is_some_and(|folder| BRANDKIT_SUBDIRS.contains(&folder)))
            && parts.clone().next().is_some()
            && parts.all(|part| matches!(part, Component::Normal(name) if !name.to_string_lossy().starts_with('.')));
        if !allowed {
            return Err("Name individual files relative to the Brand Kit, such as logo/mark.svg.");
        }
        let clean = path.components().collect::<PathBuf>().to_string_lossy().into_owned();
        if !files.contains(&clean) {
            files.push(clean);
        }
    }
    Ok(files)
}

fn trash_dir(hive_root: &Path) -> PathBuf {
    hive_root.join(TRASH_DIR).join("projects")
}

fn marker_owner(dir: &Path) -> Option<Option<String>> {
    let raw = fs::read_to_string(dir.join(MARKER)).ok()?;
    let v: Value = serde_json::from_str(&raw).ok()?;
    if v.get("managed").and_then(Value::as_bool) != Some(true) {
        return None;
    }
    Some(v.get("owner").and_then(Value::as_str).map(str::to_owned))
}

fn is_real_dir(p: &Path) -> bool {
    fs::symlink_metadata(p).is_ok_and(|m| m.is_dir() && !m.file_type().is_symlink())
}

/// Creates (or reuses) the private workspace for `agent_id` under `hive/projects/agents/<slug>`.
pub fn ensure_agent_workspace(hive_root: &Path, agent_id: &str, now_ms: u64) -> io::Result<PathBuf> {
    let base = agent_workspaces_dir(hive_root);
    fs::create_dir_all(&base)?;
    let mut slug = project_folder_name(agent_id);
    if slug == BRANDKIT_DIR || slug == AGENTS_PROJECTS_DIR || slug.starts_with('.') {
        slug.push_str("-agent");
    }
    for n in 1..100 {
        let name = if n == 1 { slug.clone() } else { format!("{slug}-{n}") };
        let dir = base.join(&name);
        if fs::symlink_metadata(&dir).is_err() {
            fs::create_dir_all(&dir)?;
            write_marker(&dir, agent_id, now_ms)?;
            return Ok(dir);
        }
        if is_real_dir(&dir) && marker_owner(&dir) == Some(Some(agent_id.to_owned())) {
            return Ok(dir);
        }
    }
    Err(io::Error::other("no free workspace folder name"))
}

fn write_marker(dir: &Path, agent_id: &str, now_ms: u64) -> io::Result<()> {
    let body = json!({ "managed": true, "owner": agent_id, "createdAtMs": now_ms });
    fs::write(dir.join(MARKER), serde_json::to_string_pretty(&body)?)
}

/// Pre-creates the shared brand kit. Never overwrites anything the user placed there.
pub fn ensure_brandkit(hive_root: &Path) -> io::Result<PathBuf> {
    let projects = projects_dir(hive_root);
    ensure_real_dir(&projects)?;
    let dir = brandkit_dir(hive_root);
    ensure_real_dir(&dir)?;
    for sub in BRANDKIT_SUBDIRS {
        ensure_real_dir(&dir.join(sub))?;
    }
    let initialized = hive_root.join(BRANDKIT_INITIALIZED);
    if !initialized.is_file() {
        for (rel, content) in [("README.md", BRANDKIT_README)]
            .into_iter()
            .chain(BRANDKIT_STARTER_FILES)
        {
            write_starter(&dir.join(rel), content)?;
        }
        write_starter(&initialized, "")?;
    }
    Ok(dir)
}

fn ensure_real_dir(path: &Path) -> io::Result<()> {
    match fs::create_dir(path) {
        Err(error) if error.kind() == io::ErrorKind::AlreadyExists && is_real_dir(path) => Ok(()),
        result => result,
    }
}

fn write_starter(path: &Path, content: &str) -> io::Result<()> {
    match fs::File::create_new(path) {
        Ok(mut file) => file.write_all(content.as_bytes()),
        Err(error) if error.kind() == io::ErrorKind::AlreadyExists => Ok(()),
        Err(error) => Err(error),
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ManagedWorkspace {
    pub name: String,
    pub path: PathBuf,
    pub owner: Option<String>,
    pub in_use: bool,
}

/// Lists managed workspaces. A workspace is in use while its owner is a live
/// agent or any live agent's cwd is inside it.
pub fn list_managed(
    hive_root: &Path,
    live_owners: &HashSet<String>,
    live_cwds: &[PathBuf],
) -> Vec<ManagedWorkspace> {
    let live: Vec<PathBuf> = live_cwds
        .iter()
        .map(|p| fs::canonicalize(p).unwrap_or_else(|_| p.clone()))
        .collect();
    let mut out = Vec::new();
    let kit = brandkit_dir(hive_root);
    for root in [agent_workspaces_dir(hive_root), projects_dir(hive_root)] {
        let Ok(entries) = fs::read_dir(&root) else {
            continue;
        };
        for e in entries.flatten() {
            let path = e.path();
            if path == kit || !is_real_dir(&path) {
                continue;
            }
            let Some(owner) = marker_owner(&path) else {
                continue;
            };
            let canon = fs::canonicalize(&path).unwrap_or_else(|_| path.clone());
            let in_use = owner.as_ref().is_some_and(|o| live_owners.contains(o))
                || live.iter().any(|c| c.starts_with(&canon));
            out.push(ManagedWorkspace {
                name: e.file_name().to_string_lossy().into_owned(),
                path,
                owner,
                in_use,
            });
        }
    }
    out.sort_by(|a, b| a.name.cmp(&b.name));
    out
}

/// Moves one managed workspace into `<hive>/.trash/projects` (recoverable).
/// Refuses anything that is not a marked, real directory under `projects/agents` or `projects`.
pub fn archive_workspace(hive_root: &Path, name: &str, now_ms: u64) -> io::Result<PathBuf> {
    let bad = |m: &str| io::Error::new(io::ErrorKind::InvalidInput, m.to_owned());
    if name.is_empty()
        || name.starts_with('.')
        || name == BRANDKIT_DIR
        || name == AGENTS_PROJECTS_DIR
        || name.contains(['/', '\\'])
        || name.contains("..")
    {
        return Err(bad("not a managed workspace name"));
    }
    let nested = agent_workspaces_dir(hive_root).join(name);
    let src = if is_real_dir(&nested) && marker_owner(&nested).is_some() {
        nested
    } else {
        projects_dir(hive_root).join(name)
    };
    if !is_real_dir(&src) || marker_owner(&src).is_none() || !in_hive_projects(hive_root, &src) {
        return Err(bad("not a managed workspace"));
    }
    let trash = trash_dir(hive_root);
    fs::create_dir_all(&trash)?;
    let dest = trash.join(format!("{name}-{now_ms}"));
    fs::rename(&src, &dest)?;
    Ok(dest)
}

/// Permanently deletes everything in the workspace trash. Returns the entry count.
pub fn purge_trash(hive_root: &Path) -> io::Result<usize> {
    let trash = trash_dir(hive_root);
    let Ok(entries) = fs::read_dir(&trash) else {
        return Ok(0);
    };
    let mut removed = 0;
    for entry in entries.flatten() {
        let p = entry.path();
        let is_link = fs::symlink_metadata(&p).is_ok_and(|m| m.file_type().is_symlink());
        if is_link || !p.is_dir() {
            fs::remove_file(&p)?;
        } else {
            fs::remove_dir_all(&p)?;
        }
        removed += 1;
    }
    Ok(removed)
}

/// Another agent in `registry` already working in `cwd`, if any.
pub fn other_agent_in(registry: &Value, agent_id: &str, cwd: &Path) -> Option<String> {
    let want = fs::canonicalize(cwd).unwrap_or_else(|_| cwd.to_path_buf());
    registry.get("agents")?.as_object()?.iter().find_map(|(id, a)| {
        let theirs = a.get("cwd").and_then(Value::as_str)?;
        let theirs = PathBuf::from(theirs);
        let theirs = fs::canonicalize(&theirs).unwrap_or(theirs);
        (id != agent_id && theirs == want).then(|| id.clone())
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn tmp() -> PathBuf {
        let d = std::env::temp_dir().join(format!("md-ws-{}", uuid::Uuid::new_v4()));
        fs::create_dir_all(d.join("hive")).unwrap();
        d.join("hive")
    }

    #[test]
    fn each_agent_gets_its_own_stable_folder() {
        let hive = tmp();
        let a = ensure_agent_workspace(&hive, "pam", 1).unwrap();
        let b = ensure_agent_workspace(&hive, "jim", 2).unwrap();
        assert_ne!(a, b);
        assert_eq!(ensure_agent_workspace(&hive, "pam", 3).unwrap(), a);
        assert!(a.starts_with(agent_workspaces_dir(&hive)));
        assert!(in_hive_projects(&hive, &a));
    }

    #[test]
    fn user_folders_and_brandkit_are_never_claimed() {
        let hive = tmp();
        fs::create_dir_all(agent_workspaces_dir(&hive).join("pam")).unwrap();
        let got = ensure_agent_workspace(&hive, "pam", 1).unwrap();
        assert_eq!(got.file_name().unwrap(), "pam-2");
        let kit = ensure_agent_workspace(&hive, "brandkit", 1).unwrap();
        assert_eq!(kit.file_name().unwrap(), "brandkit-agent");
    }

    #[test]
    fn brandkit_is_precreated_and_keeps_user_files() {
        let hive = tmp();
        let kit = ensure_brandkit(&hive).unwrap();
        assert!(kit.join("logo").is_dir() && kit.join("README.md").is_file());
        assert!(kit.join("colors/palette.md").is_file());
        assert!(kit.join("fonts/fonts.md").is_file());
        assert!(kit.join("guidelines/voice-and-tone.md").is_file());
        fs::write(kit.join("logo/mark.svg"), "<svg/>").unwrap();
        fs::write(kit.join("README.md"), "mine").unwrap();
        fs::write(kit.join("colors/palette.md"), "# custom").unwrap();
        ensure_brandkit(&hive).unwrap();
        assert!(kit.join("logo/mark.svg").is_file());
        assert_eq!(fs::read_to_string(kit.join("README.md")).unwrap(), "mine");
        assert_eq!(
            fs::read_to_string(kit.join("colors/palette.md")).unwrap(),
            "# custom"
        );
        assert!(archive_workspace(&hive, BRANDKIT_DIR, 1).is_err());
    }

    #[test]
    fn archive_only_touches_marked_folders_then_purge_empties_trash() {
        let hive = tmp();
        let ws = ensure_agent_workspace(&hive, "old-agent", 1).unwrap();
        fs::write(ws.join("notes.md"), "x").unwrap();
        let user = projects_dir(&hive).join("my-repo");
        fs::create_dir_all(&user).unwrap();

        let live: HashSet<String> = HashSet::new();
        let list = list_managed(&hive, &live, &[]);
        assert_eq!(list.len(), 1);
        assert!(!list[0].in_use);
        let mut live = HashSet::new();
        live.insert("old-agent".to_string());
        assert!(list_managed(&hive, &live, &[])[0].in_use);

        assert!(archive_workspace(&hive, "my-repo", 5).is_err());
        assert!(archive_workspace(&hive, "../x", 5).is_err());
        let moved = archive_workspace(&hive, "old-agent", 5).unwrap();
        assert!(moved.join("notes.md").is_file());
        assert!(!ws.exists() && user.is_dir());
        assert_eq!(purge_trash(&hive).unwrap(), 1);
        assert!(!moved.exists());
    }

    #[test]
    fn detects_a_shared_folder() {
        let hive = tmp();
        let ws = ensure_agent_workspace(&hive, "pam", 1).unwrap();
        let reg = json!({ "agents": { "pam": { "cwd": ws }, "jim": { "cwd": "/elsewhere" } } });
        assert_eq!(other_agent_in(&reg, "jim", &ws), Some("pam".into()));
        assert_eq!(other_agent_in(&reg, "pam", &ws), None);
    }

    #[test]
    fn auto_cwd_sentinel() {
        assert!(is_auto_cwd("") && is_auto_cwd(" @AUTO ") && !is_auto_cwd("/tmp/x"));
    }
}
