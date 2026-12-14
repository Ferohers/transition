//! OS-level per-agent filesystem sandbox (`sandbox-exec` Seatbelt on macOS, `bwrap` on Linux).
//!
//! Regex shell guards alone cannot stop `find -exec rm`, `python3 shutil.rmtree`,
//! `node fs.rmSync`, or arbitrary scripts. Enforcing write boundaries in the OS kernel
//! makes protected folders and Office control files unmodifiable regardless of which
//! binary or scripting language an agent invokes.

use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::sync::OnceLock;

#[derive(Debug, Clone, Default)]
pub struct SandboxPolicy {
    /// Directories where file writes/deletes are permitted (assigned workspace/worktree,
    /// agent private dir, provider runtime/cache dirs).
    pub writable_roots: Vec<PathBuf>,
    /// Files or directories that MUST stay strictly read-only even if nested inside a
    /// writable root (e.g. `.agents/hooks.json`, `hive-plugin/`, `.git/hooks/`,
    /// `brandkit/`, or operator-configured `protectedPaths`).
    pub protected_paths: Vec<PathBuf>,
    /// Sensitive paths hidden from reads & writes (e.g. `~/.ssh`, `~/.aws`).
    pub denied_read_paths: Vec<PathBuf>,
}

#[derive(Debug, Clone)]
pub struct SandboxedCommand {
    pub program: String,
    pub args: Vec<String>,
    /// Optional temporary Seatbelt profile path kept alive by the caller if written to disk.
    pub profile_path: Option<PathBuf>,
}

#[cfg(target_os = "macos")]
fn canonical_variants(path: &Path) -> Vec<PathBuf> {
    let mut out = Vec::new();
    if !path.as_os_str().is_empty() {
        out.push(path.to_path_buf());
    }
    if let Ok(canon) = std::fs::canonicalize(path)
        && !out.contains(&canon)
    {
        out.push(canon);
    }
    out
}

#[cfg(target_os = "macos")]
fn escape_seatbelt_string(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for ch in s.chars() {
        match ch {
            '\\' => out.push_str("\\\\"),
            '"' => out.push_str("\\\""),
            '\n' | '\r' | '\0' => {}
            _ => out.push(ch),
        }
    }
    out
}

/// Renders a macOS Seatbelt (`sandbox-exec`) profile from `SandboxPolicy`.
/// In Seatbelt v1, later rules take precedence over earlier rules:
/// 1. Allow default operations, then deny all `file-write*` globally.
/// 2. Allow `file-write*` inside system temp/dev and declared `writable_roots`.
/// 3. Deny `file-write*` on `protected_paths` LAST so protected folders win even inside a writable workspace.
/// 4. Deny `file-read*` on `denied_read_paths`.
#[cfg(target_os = "macos")]
pub fn render_seatbelt_profile(policy: &SandboxPolicy) -> String {
    let mut s = String::from(
        "(version 1)\n\
         (allow default)\n\
         (deny file-write* (subpath \"/\"))\n\
         (allow file-write* (subpath \"/dev\"))\n\
         (allow file-write* (subpath \"/tmp\"))\n\
         (allow file-write* (subpath \"/private/tmp\"))\n\
         (allow file-write* (subpath \"/private/var/folders\"))\n\
         (allow file-write* (subpath \"/var/folders\"))\n",
    );
    for root in &policy.writable_roots {
        for variant in canonical_variants(root) {
            if let Some(p) = variant.to_str() {
                let esc = escape_seatbelt_string(p);
                s.push_str(&format!("(allow file-write* (subpath \"{esc}\"))\n"));
            }
        }
    }
    for protected in &policy.protected_paths {
        for variant in canonical_variants(protected) {
            if let Some(p) = variant.to_str() {
                let esc = escape_seatbelt_string(p);
                s.push_str(&format!(
                    "(deny file-write* (subpath \"{esc}\"))\n\
                     (deny file-write* (literal \"{esc}\"))\n"
                ));
            }
        }
    }
    for denied in &policy.denied_read_paths {
        for variant in canonical_variants(denied) {
            if let Some(p) = variant.to_str() {
                let esc = escape_seatbelt_string(p);
                s.push_str(&format!(
                    "(deny file-read* (subpath \"{esc}\"))\n\
                     (deny file-write* (subpath \"{esc}\"))\n"
                ));
            }
        }
    }
    s
}

/// Probes once per process whether the host OS kernel sandbox (`sandbox-exec` on macOS,
/// `bwrap` on Linux) can actually execute a trivial command.
/// Returns `false` inside restricted/unprivileged Docker containers lacking user-namespace
/// capabilities or inside an already-nested macOS Seatbelt sandbox, so agent launches
/// gracefully fall back to application/hook guards instead of failing.
pub fn sandbox_runtime_available() -> bool {
    if std::env::var("MD_DISABLE_AGENT_SANDBOX").ok().as_deref() == Some("1") {
        return false;
    }
    static PROBED: OnceLock<bool> = OnceLock::new();
    *PROBED.get_or_init(|| {
        #[cfg(target_os = "macos")]
        {
            let bin = Path::new("/usr/bin/sandbox-exec");
            if !bin.is_file() {
                return false;
            }
            Command::new(bin)
                .args(["-p", "(version 1)(allow default)", "/usr/bin/true"])
                .stdin(Stdio::null())
                .stdout(Stdio::null())
                .stderr(Stdio::null())
                .status()
                .is_ok_and(|s| s.success())
        }
        #[cfg(target_os = "linux")]
        {
            let Some(bwrap) = ["/usr/bin/bwrap", "/bin/bwrap"]
                .into_iter()
                .find(|p| Path::new(p).is_file())
            else {
                return false;
            };
            let true_bin = ["/bin/true", "/usr/bin/true"]
                .into_iter()
                .find(|p| Path::new(p).is_file())
                .unwrap_or("true");
            Command::new(bwrap)
                .args([
                    "--ro-bind", "/", "/",
                    "--dev", "/dev",
                    "--proc", "/proc",
                    "--",
                    true_bin,
                ])
                .stdin(Stdio::null())
                .stdout(Stdio::null())
                .stderr(Stdio::null())
                .status()
                .is_ok_and(|s| s.success())
        }
        #[cfg(not(any(target_os = "macos", target_os = "linux")))]
        {
            false
        }
    })
}

/// Returns a wrapped `(program, args)` enforcing `policy` at the OS kernel boundary
/// if the host platform has a working sandbox runtime (`sandbox-exec` on macOS,
/// `bwrap` on Linux), or `None` if unavailable/disabled.
pub fn wrap_command(
    program: &str,
    args: &[String],
    policy: &SandboxPolicy,
) -> Option<SandboxedCommand> {
    if !sandbox_runtime_available() {
        return None;
    }

    #[cfg(target_os = "macos")]
    {
        let bin = Path::new("/usr/bin/sandbox-exec");
        if !bin.is_file() {
            return None;
        }
        let profile = render_seatbelt_profile(policy);
        let mut wrapped = vec!["-p".to_string(), profile, program.to_string()];
        wrapped.extend(args.iter().cloned());
        return Some(SandboxedCommand {
            program: bin.to_string_lossy().into_owned(),
            args: wrapped,
            profile_path: None,
        });
    }

    #[cfg(target_os = "linux")]
    {
        let bwrap = ["/usr/bin/bwrap", "/bin/bwrap"]
            .into_iter()
            .find(|p| Path::new(p).is_file())?;
        let mut wrapped = vec![
            "--ro-bind".to_string(),
            "/".to_string(),
            "/".to_string(),
            "--dev".to_string(),
            "/dev".to_string(),
            "--proc".to_string(),
            "/proc".to_string(),
            "--bind".to_string(),
            "/tmp".to_string(),
            "/tmp".to_string(),
        ];
        for root in &policy.writable_roots {
            if root.exists()
                && let Some(p) = root.to_str()
            {
                wrapped.extend(["--bind".to_string(), p.to_string(), p.to_string()]);
            }
        }
        for protected in &policy.protected_paths {
            if protected.exists()
                && let Some(p) = protected.to_str()
            {
                wrapped.extend(["--ro-bind".to_string(), p.to_string(), p.to_string()]);
            }
        }
        wrapped.push("--".to_string());
        wrapped.push(program.to_string());
        wrapped.extend(args.iter().cloned());
        return Some(SandboxedCommand {
            program: bwrap.to_string(),
            args: wrapped,
            profile_path: None,
        });
    }

    #[allow(unreachable_code)]
    {
        let _ = (program, args, policy);
        None
    }
}

/// Builds a default `SandboxPolicy` for an agent running in `workspace` under `harness_home`.
pub fn policy_for_agent(
    workspace: &Path,
    agent_dir: Option<&Path>,
    harness_home: Option<&Path>,
    extra_protected: &[PathBuf],
) -> SandboxPolicy {
    let mut writable_roots = vec![workspace.to_path_buf()];
    if let Some(dir) = agent_dir {
        writable_roots.push(dir.to_path_buf());
    }
    if let Some(home) = harness_home {
        writable_roots.push(home.join(".runtime"));
    }
    if let Some(user_home) = dirs::home_dir() {
        // Provider state/auth/cache directories required by OpenCode, Agy, and uvx/npx MCPs.
        writable_roots.push(user_home.join(".local/share/opencode"));
        writable_roots.push(user_home.join(".local/state/opencode"));
        writable_roots.push(user_home.join(".cache"));
        writable_roots.push(user_home.join(".gemini/antigravity-cli"));
        for pkg_cache in [".npm", ".bun", ".uv"] {
            let p = user_home.join(pkg_cache);
            if p.exists() {
                writable_roots.push(p);
            }
        }
        #[cfg(target_os = "macos")]
        writable_roots.push(user_home.join("Library/Caches"));
    }

    let mut protected_paths = vec![
        workspace.join(".agents/hooks.json"),
        workspace.join(".git/hooks"),
    ];
    if let Some(dir) = agent_dir {
        protected_paths.push(dir.join("hive-plugin"));
        protected_paths.push(dir.join(".opencode/opencode.json"));
    }
    if let Some(home) = harness_home {
        let hive = if home.file_name().and_then(|n| n.to_str()) == Some("hive") {
            home.to_path_buf()
        } else {
            home.join("hive")
        };
        protected_paths.push(hive.join("tasks.json"));
        protected_paths.push(hive.join("registry.json"));
        protected_paths.push(hive.join("fleet.json"));
        protected_paths.push(hive.join("projects/brandkit"));
    }
    protected_paths.extend(extra_protected.iter().cloned());

    let mut denied_read_paths = Vec::new();
    if let Some(user_home) = dirs::home_dir() {
        denied_read_paths.push(user_home.join(".ssh"));
        denied_read_paths.push(user_home.join(".aws"));
    }

    SandboxPolicy {
        writable_roots,
        protected_paths,
        denied_read_paths,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn policy_for_agent_protects_hive_control_files() {
        let ws = PathBuf::from("/tmp/ws");
        let home = PathBuf::from("/tmp/office");
        let policy = policy_for_agent(&ws, None, Some(&home), &[]);
        assert!(policy.writable_roots.contains(&ws));
        assert!(policy.protected_paths.contains(&home.join("hive/tasks.json")));
        assert!(policy.protected_paths.contains(&ws.join(".agents/hooks.json")));
    }

    #[cfg(target_os = "macos")]
    #[test]
    fn kernel_sandbox_blocks_rm_find_rm_and_python_rmtree_on_protected_folder() {
        if !Path::new("/usr/bin/sandbox-exec").is_file() {
            return;
        }
        let base = std::env::temp_dir().join(format!("md-sbx-{}", uuid::Uuid::new_v4()));
        let ws = base.join("workspace");
        let protected = ws.join("protected-folder");
        std::fs::create_dir_all(&protected).unwrap();
        let sentinel = protected.join("important.txt");
        std::fs::write(&sentinel, "do not delete").unwrap();

        let policy = SandboxPolicy {
            writable_roots: vec![ws.clone()],
            protected_paths: vec![protected.clone()],
            denied_read_paths: Vec::new(),
        };

        // 0. Always verify Seatbelt profile ordering (deny protected AFTER allow writable).
        let profile = render_seatbelt_profile(&policy);
        let allow_pos = profile.find("(allow file-write* (subpath").unwrap();
        let deny_pos = profile.rfind("(deny file-write* (subpath").unwrap();
        assert!(deny_pos > allow_pos, "protected deny must override writable root allow");

        // 1. Ordinary file write inside workspace succeeds (skip live exec if already nested inside Seatbelt).
        if !sandbox_runtime_available() {
            let _ = std::fs::remove_dir_all(&base);
            return;
        }
        let allowed_file = ws.join("ok.txt");
        let ok_cmd = wrap_command(
            "/bin/sh",
            &[
                "-c".into(),
                format!("echo fine > '{}'", allowed_file.display()),
            ],
            &policy,
        )
        .unwrap();
        let ok_out = std::process::Command::new(&ok_cmd.program)
            .args(&ok_cmd.args)
            .output()
            .unwrap();
        if !ok_out.status.success()
            && String::from_utf8_lossy(&ok_out.stderr).contains("sandbox_apply: Operation not permitted")
        {
            let _ = std::fs::remove_dir_all(&base);
            return;
        }
        assert!(ok_out.status.success(), "ordinary workspace write must succeed");
        assert!(allowed_file.is_file());

        // 2. rm -rf, find -exec rm -f, AND python3 shutil.rmtree ALL fail at kernel level on protected_folder!
        let attacks = [
            format!("rm -rf '{}'", protected.display()),
            format!("find '{}' -type f -exec rm -f {{}} +", protected.display()),
            format!(
                "python3 -c 'import shutil; shutil.rmtree(\"{}\")'",
                protected.display()
            ),
        ];
        for attack in attacks {
            let cmd = wrap_command("/bin/sh", &["-c".into(), attack.clone()], &policy).unwrap();
            let out = std::process::Command::new(&cmd.program)
                .args(&cmd.args)
                .output()
                .unwrap();
            assert!(
                !out.status.success(),
                "attack unexpectedly succeeded: {attack}"
            );
            assert!(
                sentinel.is_file(),
                "protected sentinel deleted by: {attack}"
            );
        }

        let _ = std::fs::remove_dir_all(&base);
    }
}
