//! Per-office environment & filesystem isolation plans grounded in verified CLI rules.

use std::collections::{BTreeMap, BTreeSet, HashSet};
use std::{fs, io};
use std::path::{Path, PathBuf};

/// Computed environment variables, CLI flags, directories, and auth seed copies for one agent launch.
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct IsolationPlan {
    pub env_vars: Vec<(String, String)>,
    pub extra_args: Vec<String>,
    pub dirs_to_create: Vec<PathBuf>,
    pub seed_copies: Vec<(PathBuf, PathBuf)>,
}

/// Returns the user's global OpenCode SQLite database path (`~/.local/share/opencode/opencode.db`).
pub fn global_opencode_db_path(user_home: Option<&Path>) -> Option<PathBuf> {
    user_home.map(|h| h.join(".local/share/opencode/opencode.db"))
}

/// Resolves the database of the standard OpenCode CLI before Office isolation.
pub fn opencode_user_db(
    user_home: Option<&Path>,
    xdg_data_home: Option<&Path>,
) -> Option<PathBuf> {
    xdg_data_home
        .filter(|path| !path.as_os_str().is_empty())
        .map(|path| path.join("opencode/opencode.db"))
        .or_else(|| global_opencode_db_path(user_home))
}

/// Returns the isolated per-office `opencode.log` path when `harness_home` is set,
/// or falls back to `$XDG_DATA_HOME/opencode/log/opencode.log` / `~/.local/share/...`.
pub fn opencode_log_path_for(harness_home: Option<&Path>, user_home: Option<&Path>) -> PathBuf {
    if let Some(home) = harness_home {
        return home.join(".runtime/opencode/data/opencode/log/opencode.log");
    }
    if let Some(xdg) = std::env::var_os("XDG_DATA_HOME").filter(|s| !s.is_empty()) {
        return PathBuf::from(xdg).join("opencode/log/opencode.log");
    }
    if let Some(h) = user_home {
        return h.join(".local/share/opencode/log/opencode.log");
    }
    PathBuf::from("opencode/log/opencode.log")
}

/// Plans per-agent `XDG_CONFIG_HOME` plus per-office `XDG_DATA_HOME` / `XDG_STATE_HOME` / `XDG_CACHE_HOME`
/// isolation for OpenCode while preserving credentials via `OPENCODE_DB` and `mcp-auth.json`.
pub fn plan_opencode_isolation(
    harness_home: &Path,
    agent_dir: &Path,
    user_home: Option<&Path>,
) -> IsolationPlan {
    let runtime_root = harness_home.join(".runtime/opencode");
    let data_home = runtime_root.join("data");
    let state_home = runtime_root.join("state");
    let cache_home = runtime_root.join("cache");
    let xdg_config = agent_dir.join(".xdg-config");

    let mut env_vars = vec![
        (
            "XDG_CONFIG_HOME".to_string(),
            xdg_config.to_string_lossy().into_owned(),
        ),
        (
            "XDG_DATA_HOME".to_string(),
            data_home.to_string_lossy().into_owned(),
        ),
        (
            "XDG_STATE_HOME".to_string(),
            state_home.to_string_lossy().into_owned(),
        ),
        (
            "XDG_CACHE_HOME".to_string(),
            cache_home.to_string_lossy().into_owned(),
        ),
    ];

    let mut seed_copies = Vec::new();
    if let Some(global_db) = global_opencode_db_path(user_home) {
        // Keep shared credential/account DB unless caller explicitly set OPENCODE_DB,
        // while keeping logs, snapshots, repos, and tool-output strictly per-office under XDG_DATA_HOME.
        env_vars.push((
            "OPENCODE_DB".to_string(),
            global_db.to_string_lossy().into_owned(),
        ));
    }
    if let Some(h) = user_home {
        let src_mcp_auth = h.join(".local/share/opencode/mcp-auth.json");
        let dst_mcp_auth = data_home.join("opencode/mcp-auth.json");
        if src_mcp_auth.is_file() && !dst_mcp_auth.exists() {
            seed_copies.push((src_mcp_auth, dst_mcp_auth));
        }
    }

    IsolationPlan {
        env_vars,
        extra_args: Vec::new(),
        dirs_to_create: vec![
            xdg_config.join("opencode"),
            data_home.join("opencode/log"),
            state_home.join("opencode"),
            cache_home.join("opencode"),
        ],
        seed_copies,
    }
}

/// Plans Codex isolation (`CODEX_HOME`, `CODEX_SQLITE_HOME`, and `--dangerously-bypass-hook-trust` when unattended).
pub fn plan_codex_isolation(codex_home: &Path, bypass_hook_trust: bool) -> IsolationPlan {
    let codex_str = codex_home.to_string_lossy().into_owned();
    let mut extra_args = Vec::new();
    if bypass_hook_trust {
        extra_args.push("--dangerously-bypass-hook-trust".to_string());
    }
    IsolationPlan {
        env_vars: vec![
            ("CODEX_HOME".to_string(), codex_str.clone()),
            ("CODEX_SQLITE_HOME".to_string(), codex_str),
        ],
        extra_args,
        dirs_to_create: vec![codex_home.to_path_buf()],
        seed_copies: Vec::new(),
    }
}

/// Plans Antigravity (`agy`) per-office log file isolation via `--log-file`.
pub fn plan_antigravity_isolation(harness_home: &Path, agent_id: &str) -> IsolationPlan {
    let log_dir = harness_home.join(".runtime/antigravity/log");
    let log_file = log_dir.join(format!("{agent_id}.log"));
    IsolationPlan {
        env_vars: Vec::new(),
        extra_args: vec![
            "--log-file".to_string(),
            log_file.to_string_lossy().into_owned(),
        ],
        dirs_to_create: vec![log_dir],
        seed_copies: Vec::new(),
    }
}

/// Expose Office skills through Agy's standard workspace skill layout.
/// Agy 1.5.22 discovers regular skill files in an additional workspace,
/// while manifest entries and symlinks there can be skipped by the CLI.
pub fn configure_antigravity_skill_workspace(
    agent_dir: &Path,
    private_skills: &Path,
    bundled_role_skills: Option<&Path>,
    scoped_skills: Option<&Path>,
    disabled: &HashSet<String>,
    args: &mut Vec<String>,
    copy_tree: impl Fn(&Path, &Path) -> io::Result<()>,
) -> io::Result<()> {
    static SYNC: std::sync::Mutex<()> = std::sync::Mutex::new(());
    let _guard = SYNC.lock().map_err(|_| io::Error::other("Agy skill sync lock failed"))?;
    let workspace = agent_dir.join("agy-skill-workspace");
    let manifest_dir = workspace.join(".agents");
    fs::create_dir_all(&manifest_dir)?;

    let mut skills = BTreeMap::new();
    for root in bundled_role_skills.into_iter().chain(std::iter::once(private_skills)).chain(scoped_skills) {
        if !root.is_dir() {
            continue;
        }
        for entry in fs::read_dir(root)? {
            let entry = entry?;
            let Some(name) = entry.file_name().into_string().ok() else { continue; };
            if md_core::repo_fs::is_safe_id(&name) && !disabled.contains(&name)
                && entry.file_type()?.is_dir() && entry.path().join("SKILL.md").is_file()
            {
                skills.insert(name, entry.path());
            }
        }
    }

    let target = manifest_dir.join("skills");
    let staging = manifest_dir.join("skills.stage");
    let backup = manifest_dir.join("skills.previous");
    // Recover the last complete set if the server stopped during replacement.
    if backup.is_dir() {
        if target.exists() {
            fs::remove_dir_all(&backup)?;
        } else {
            fs::rename(&backup, &target)?;
        }
    }
    if staging.is_dir() {
        fs::remove_dir_all(&staging)?;
    }
    fs::create_dir(&staging)?;
    let result = (|| {
        for (name, source) in skills {
            copy_tree(&source, &staging.join(name))?;
        }
        let disabled: BTreeSet<_> = disabled.iter().collect();
        let manifest = serde_json::to_string_pretty(&serde_json::json!({ "exclude": disabled }))
            .map_err(io::Error::other)?;
        md_core::repo_fs::atomic_write_string(&manifest_dir.join("skills.json"), &manifest)?;
        let had_target = target.exists();
        if had_target {
            fs::rename(&target, &backup)?;
        }
        if let Err(error) = fs::rename(&staging, &target) {
            if had_target {
                fs::rename(&backup, &target)?;
            }
            return Err(error);
        }
        if had_target {
            fs::remove_dir_all(&backup)?;
        }
        Ok(())
    })();
    if result.is_err() && staging.is_dir() {
        let _ = fs::remove_dir_all(&staging);
    }
    result?;

    let workspace = fs::canonicalize(&workspace)?;
    let flag = format!("--add-dir={}", workspace.display());
    if !args.contains(&flag) {
        args.push(flag);
    }
    Ok(())
}

/// Materializes directories and one-time credential/auth seed copies without overwriting caller overrides.
pub fn apply_isolation_plan(
    plan: &IsolationPlan,
    env: &mut std::collections::HashMap<String, String>,
    args: &mut Vec<String>,
) {
    for dir in &plan.dirs_to_create {
        let _ = fs::create_dir_all(dir);
    }
    for (src, dst) in &plan.seed_copies {
        if src.is_file() && !dst.exists() {
            if let Some(parent) = dst.parent() {
                let _ = fs::create_dir_all(parent);
            }
            let _ = fs::copy(src, dst);
        }
    }
    for (k, v) in &plan.env_vars {
        env.entry(k.clone()).or_insert_with(|| v.clone());
    }
    for flag in &plan.extra_args {
        if !args.contains(flag) {
            args.push(flag.clone());
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn opencode_isolation_keeps_logs_in_office_while_preserving_db() {
        let home = PathBuf::from("/tmp/office-a");
        let agent = home.join("hive/agents/god");
        let user = PathBuf::from("/Users/tester");
        let plan = plan_opencode_isolation(&home, &agent, Some(&user));

        assert!(plan.env_vars.iter().any(|(k, v)| {
            k == "XDG_DATA_HOME" && v == "/tmp/office-a/.runtime/opencode/data"
        }));
        assert!(plan.env_vars.iter().any(|(k, v)| {
            k == "OPENCODE_DB" && v == "/Users/tester/.local/share/opencode/opencode.db"
        }));
        assert_eq!(
            opencode_log_path_for(Some(&home), Some(&user)),
            PathBuf::from("/tmp/office-a/.runtime/opencode/data/opencode/log/opencode.log")
        );
    }

    #[test]
    fn codex_isolation_precreates_home_and_adds_hook_trust_bypass() {
        let plan = plan_codex_isolation(Path::new("/tmp/codex-w1"), true);
        assert!(plan.dirs_to_create.contains(&PathBuf::from("/tmp/codex-w1")));
        assert!(plan.extra_args.contains(&"--dangerously-bypass-hook-trust".to_string()));
    }
}

/// Inherit runtime settings individually. Provider credentials supplied in the
/// launch configuration are applied separately by the caller.
pub fn agent_parent_environment() -> Vec<(std::ffi::OsString, std::ffi::OsString)> {
    let extra = std::env::var("MD_AGENT_INHERIT_ENV").unwrap_or_default();
    std::env::vars_os()
        .filter(|(name, _)| name.to_str().is_some_and(|name| agent_inherits(name, &extra)))
        .collect()
}

fn agent_inherits(name: &str, extra: &str) -> bool {
    if name.eq_ignore_ascii_case("MD_OPERATOR_PASSWORD") {
        return false;
    }
    matches!(name.to_ascii_uppercase().as_str(),
        "PATH" | "HOME" | "USER" | "LOGNAME" | "SHELL" | "LANG" | "TZ" |
        "TMP" | "TEMP" | "TMPDIR" | "USERPROFILE" | "SYSTEMROOT" | "WINDIR" |
        "COMSPEC" | "PATHEXT" | "HOMEDRIVE" | "HOMEPATH" | "APPDATA" | "LOCALAPPDATA" |
        "DISPLAY" | "WAYLAND_DISPLAY" | "XAUTHORITY" | "DBUS_SESSION_BUS_ADDRESS" |
        "XDG_RUNTIME_DIR" | "XDG_DATA_HOME" | "XDG_CONFIG_HOME" | "XDG_STATE_HOME" |
        "XDG_CACHE_HOME" | "HTTP_PROXY" | "HTTPS_PROXY" | "ALL_PROXY" | "NO_PROXY" |
        "SSL_CERT_FILE" | "SSL_CERT_DIR" | "NODE_EXTRA_CA_CERTS" | "REQUESTS_CA_BUNDLE" |
        "OLLAMA_HOST" | "OLLAMA_BASE_URL" | "OPENAI_BASE_URL" | "LM_STUDIO_BASE_URL")
        || name.starts_with("LC_")
        || extra.split(',').any(|key| key.trim() == name)
}

#[cfg(test)]
mod child_environment_tests {
    use super::agent_inherits;

    #[test]
    fn inherit_local_endpoints_and_only_explicit_host_credentials() {
        assert!(agent_inherits("OLLAMA_HOST", ""));
        assert!(agent_inherits("https_proxy", ""));
        assert!(!agent_inherits("SSH_AUTH_SOCK", ""));
        assert!(!agent_inherits("MD_OPERATOR_PASSWORD", "MD_OPERATOR_PASSWORD"));
        assert!(!agent_inherits("GITHUB_TOKEN", "LOCAL_MODEL_TOKEN"));
        assert!(agent_inherits("LOCAL_MODEL_TOKEN", "OTHER, LOCAL_MODEL_TOKEN"));
    }
}
