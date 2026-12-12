//! Git repository inspection, diffs, and worktree management (`src/main/git.ts`, `worktreeAdmin.ts`).

use md_core::config::expand_tilde;
use md_core::repo_fs::{read_file_text, safe_resolve};
use serde::{Deserialize, Serialize};
use std::path::{Path, PathBuf};
use std::process::Stdio;
use std::time::Duration;
use tokio::process::Command;

mod publisher;
pub use publisher::{PublisherTreeEntry, github_publisher_tree};

const GIT_TIMEOUT: Duration = Duration::from_secs(8);
const MAX_DIFF_BYTES: usize = 2 * 1024 * 1024;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct GitBranchInfo {
    pub current: Option<String>,
    pub detached: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct GitStatusEntry {
    pub path: String,
    pub index: String,
    pub worktree: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub old_path: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct GitStatus {
    pub staged: Vec<GitStatusEntry>,
    pub unstaged: Vec<GitStatusEntry>,
    pub untracked: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct GitCommit {
    pub sha: String,
    pub short_sha: String,
    pub parents: Vec<String>,
    pub subject: String,
    pub author: String,
    pub time: i64,
    pub refs: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct GitBranches {
    pub local: Vec<String>,
    pub remote: Vec<String>,
    pub current: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct GitAheadBehind {
    pub ahead: u32,
    pub behind: u32,
    pub upstream: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct GitDiff {
    pub ok: bool,
    pub path: String,
    pub rel_path: String,
    pub head: String,
    pub working: String,
    pub head_exists: bool,
    pub working_exists: bool,
    pub is_binary: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct GitWorktreeInfo {
    pub path: String,
    pub branch: Option<String>,
    pub head: Option<String>,
    pub bare: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct GitCommitFile {
    pub path: String,
    pub status: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub old_path: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct GitFileAtRev {
    pub ok: bool,
    pub exists: bool,
    pub is_binary: bool,
    pub content: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub error: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct GitCompare {
    pub ahead: u32,
    pub behind: u32,
    pub merge_base: Option<String>,
    pub files: Vec<GitCommitFile>,
}

fn is_safe_rev(rev: &str) -> bool {
    !rev.is_empty()
        && rev.len() <= 256
        && !rev.starts_with('-')
        && !rev.contains('\0')
        && !rev.contains("..")
}

async fn run_git(cwd: &str, args: &[&str]) -> Result<String, String> {
    let dir = expand_tilde(cwd);
    if !dir.is_dir() {
        return Err(format!("cwd does not exist: {}", dir.display()));
    }
    let mut cmd = Command::new("git");
    cmd.arg("-c")
        .arg("protocol.file.allow=never")
        .args(args)
        .current_dir(&dir)
        .env("GIT_TERMINAL_PROMPT", "0")
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());

    let output = tokio::time::timeout(GIT_TIMEOUT, cmd.output())
        .await
        .map_err(|_| "git did not answer in time and was stopped".to_string())?
        .map_err(|e| e.to_string())?;

    if output.status.success() {
        Ok(String::from_utf8_lossy(&output.stdout).into_owned())
    } else {
        let err = String::from_utf8_lossy(&output.stderr).trim().to_string();
        Err(if err.is_empty() {
            format!("git exited {}", output.status)
        } else {
            err
        })
    }
}

pub async fn is_repo(cwd: &str) -> bool {
    run_git(cwd, &["rev-parse", "--is-inside-work-tree"])
        .await
        .is_ok_and(|s| s.trim() == "true")
}

pub async fn main_repo(cwd: &str) -> Option<String> {
    let common = run_git(cwd, &["rev-parse", "--path-format=absolute", "--git-common-dir"])
        .await
        .ok()?;
    let p = PathBuf::from(common.trim());
    if p.file_name().and_then(|n| n.to_str()) == Some(".git") {
        p.parent().map(|d| d.to_string_lossy().into_owned())
    } else {
        run_git(cwd, &["rev-parse", "--show-toplevel"])
            .await
            .ok()
            .map(|s| s.trim().to_string())
    }
}

pub async fn get_branch(cwd: &str) -> Result<GitBranchInfo, String> {
    let out = run_git(cwd, &["rev-parse", "--abbrev-ref", "HEAD"]).await?;
    let name = out.trim();
    if name == "HEAD" {
        Ok(GitBranchInfo {
            current: None,
            detached: true,
        })
    } else {
        Ok(GitBranchInfo {
            current: Some(name.to_string()),
            detached: false,
        })
    }
}

pub async fn get_status(cwd: &str) -> Result<GitStatus, String> {
    let out = run_git(cwd, &["status", "--porcelain=v1", "-z", "--untracked-files=all"]).await?;
    let tokens: Vec<&str> = out.split('\0').filter(|t| !t.is_empty()).collect();
    let mut staged = Vec::new();
    let mut unstaged = Vec::new();
    let mut untracked = Vec::new();

    let mut i = 0;
    while i < tokens.len() {
        let tok = tokens[i];
        if tok.len() < 3 {
            i += 1;
            continue;
        }
        let index = &tok[0..1];
        let worktree = &tok[1..2];
        let path = &tok[3..];
        if index == "?" && worktree == "?" {
            untracked.push(path.to_string());
            i += 1;
            continue;
        }
        let mut old_path = None;
        if (matches!(index, "R" | "C") || matches!(worktree, "R" | "C"))
            && let Some(next_tok) = tokens.get(i + 1)
        {
            old_path = Some((*next_tok).to_string());
            i += 1;
        }
        let entry = GitStatusEntry {
            path: path.to_string(),
            index: index.to_string(),
            worktree: worktree.to_string(),
            old_path,
        };
        if index != " " && index != "?" {
            staged.push(entry.clone());
        }
        if worktree != " " && worktree != "?" {
            unstaged.push(entry);
        }
        i += 1;
    }

    Ok(GitStatus {
        staged,
        unstaged,
        untracked,
    })
}

pub async fn get_log(cwd: &str, count: usize) -> Result<Vec<GitCommit>, String> {
    let max_count = format!("--max-count={}", count.clamp(1, 500));
    let fmt = "--pretty=format:%H\x1f%P\x1f%s\x1f%an\x1f%at\x1f%D\x1e";
    let out = run_git(cwd, &["log", "--all", &max_count, fmt]).await?;
    let mut commits = Vec::new();
    for rec in out.split('\x1e') {
        if rec.trim().is_empty() {
            continue;
        }
        let fields: Vec<&str> = rec.split('\x1f').collect();
        if fields.len() < 6 || fields[0].is_empty() {
            continue;
        }
        let sha = fields[0].to_string();
        let short_sha = sha.chars().take(7).collect();
        let parents = fields[1]
            .split(' ')
            .filter(|p| !p.is_empty())
            .map(ToString::to_string)
            .collect();
        let refs = fields[5]
            .split(", ")
            .map(str::trim)
            .filter(|r| !r.is_empty())
            .map(ToString::to_string)
            .collect();
        commits.push(GitCommit {
            sha,
            short_sha,
            parents,
            subject: fields[2].to_string(),
            author: fields[3].to_string(),
            time: fields[4].parse::<i64>().unwrap_or(0),
            refs,
        });
    }
    Ok(commits)
}

pub async fn get_branches(cwd: &str) -> Result<GitBranches, String> {
    let out = run_git(cwd, &["branch", "-a", "--format=%(HEAD)\x1f%(refname:short)"]).await?;
    let mut current = None;
    let mut local = Vec::new();
    let mut remote = Vec::new();
    for line in out.lines() {
        let Some((head, name)) = line.split_once('\x1f') else {
            continue;
        };
        if name.is_empty() {
            continue;
        }
        if head.trim() == "*" {
            current = Some(name.to_string());
        }
        if let Some(stripped) = name.strip_prefix("remotes/") {
            remote.push(stripped.to_string());
        } else {
            local.push(name.to_string());
        }
    }
    Ok(GitBranches {
        local,
        remote,
        current,
    })
}

pub async fn get_ahead_behind(cwd: &str) -> Result<GitAheadBehind, String> {
    let Ok(up) = run_git(
        cwd,
        &["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"],
    )
    .await
    else {
        return Ok(GitAheadBehind {
            ahead: 0,
            behind: 0,
            upstream: None,
        });
    };
    let upstream = up.trim().to_string();
    let spec = format!("HEAD...{upstream}");
    let ab = run_git(cwd, &["rev-list", "--left-right", "--count", &spec]).await?;
    let mut parts = ab.trim().split('\t');
    let ahead = parts.next().and_then(|s| s.parse().ok()).unwrap_or(0);
    let behind = parts.next().and_then(|s| s.parse().ok()).unwrap_or(0);
    Ok(GitAheadBehind {
        ahead,
        behind,
        upstream: Some(upstream),
    })
}

pub async fn get_diff(cwd: &str, rel_path: &str) -> Result<GitDiff, String> {
    let abs = safe_resolve(cwd, rel_path).ok_or_else(|| "path escapes repo".to_string())?;
    let spec = format!("HEAD:{rel_path}");
    let head_res = run_git(cwd, &["show", &spec]).await;
    let (head, head_exists) = match head_res {
        Ok(s) if s.len() <= MAX_DIFF_BYTES => (s, true),
        Ok(_) => return Err("HEAD file exceeds 2 MB diff limit".to_string()),
        Err(_) => (String::new(), false),
    };
    let (working, working_exists, is_binary) = if abs.exists() {
        match read_file_text(cwd, rel_path) {
            Ok((text, _, _)) => (text, true, head.contains('\0')),
            Err(e) if e.contains("binary") => (String::new(), true, true),
            Err(e) => return Err(e),
        }
    } else {
        (String::new(), false, head.contains('\0'))
    };

    Ok(GitDiff {
        ok: true,
        path: abs.to_string_lossy().into_owned(),
        rel_path: rel_path.to_string(),
        head,
        working,
        head_exists,
        working_exists,
        is_binary,
    })
}

pub async fn list_worktrees(cwd: &str) -> Result<Vec<GitWorktreeInfo>, String> {
    let out = run_git(cwd, &["worktree", "list", "--porcelain"]).await?;
    let mut list = Vec::new();
    let mut cur: Option<GitWorktreeInfo> = None;
    for line in out.lines() {
        if let Some(path) = line.strip_prefix("worktree ") {
            if let Some(done) = cur.take() {
                list.push(done);
            }
            cur = Some(GitWorktreeInfo {
                path: path.to_string(),
                branch: None,
                head: None,
                bare: false,
            });
        } else if let Some(c) = cur.as_mut() {
            if let Some(h) = line.strip_prefix("HEAD ") {
                c.head = Some(h.to_string());
            } else if let Some(b) = line.strip_prefix("branch ") {
                c.branch = Some(b.strip_prefix("refs/heads/").unwrap_or(b).to_string());
            } else if line == "bare" {
                c.bare = true;
            }
        }
    }
    if let Some(done) = cur {
        list.push(done);
    }
    Ok(list)
}

pub async fn checkout(cwd: &str, reference: &str, detach: bool) -> Result<(), String> {
    if reference.starts_with('-') || reference.contains('\0') {
        return Err("invalid revision".to_string());
    }
    let mut args = vec!["checkout"];
    if detach {
        args.push("--detach");
    }
    args.push(reference);
    run_git(cwd, &args).await.map(|_| ())
}

fn parse_name_status_z(raw: &str) -> Vec<GitCommitFile> {
    let tokens: Vec<&str> = raw.split('\0').filter(|t| !t.is_empty()).collect();
    let mut files = Vec::new();
    let mut i = 0;
    while i < tokens.len() {
        let status = tokens[i];
        let Some(first) = status.chars().next() else {
            i += 1;
            continue;
        };
        if !first.is_ascii_uppercase() {
            i += 1;
            continue;
        }
        let kind = first.to_string();
        if first == 'R' || first == 'C' {
            if let (Some(old_p), Some(new_p)) = (tokens.get(i + 1), tokens.get(i + 2)) {
                files.push(GitCommitFile {
                    path: (*new_p).to_string(),
                    status: kind,
                    old_path: Some((*old_p).to_string()),
                });
                i += 3;
                continue;
            }
        } else if let Some(path) = tokens.get(i + 1) {
            files.push(GitCommitFile {
                path: (*path).to_string(),
                status: kind,
                old_path: None,
            });
            i += 2;
            continue;
        }
        i += 1;
    }
    files
}

pub async fn get_log_graph(cwd: &str, count: usize, skip: usize) -> Result<Vec<GitCommit>, String> {
    let max_count = format!("--max-count={}", count.clamp(1, 500));
    let skip_arg = format!("--skip={skip}");
    let fmt = "--pretty=format:%H\x1f%P\x1f%s\x1f%an\x1f%at\x1f%D\x1e";
    let out = run_git(cwd, &["log", "--all", &max_count, &skip_arg, fmt]).await?;
    let mut commits = Vec::new();
    for rec in out.split('\x1e') {
        if rec.trim().is_empty() {
            continue;
        }
        let fields: Vec<&str> = rec.split('\x1f').collect();
        if fields.len() < 6 || fields[0].is_empty() {
            continue;
        }
        let sha = fields[0].to_string();
        let short_sha = sha.chars().take(7).collect();
        let parents = fields[1]
            .split(' ')
            .filter(|p| !p.is_empty())
            .map(ToString::to_string)
            .collect();
        let refs = fields[5]
            .split(", ")
            .map(str::trim)
            .filter(|r| !r.is_empty())
            .map(ToString::to_string)
            .collect();
        commits.push(GitCommit {
            sha,
            short_sha,
            parents,
            subject: fields[2].to_string(),
            author: fields[3].to_string(),
            time: fields[4].parse::<i64>().unwrap_or(0),
            refs,
        });
    }
    Ok(commits)
}

pub async fn get_commit_files(cwd: &str, sha: &str) -> Result<Vec<GitCommitFile>, String> {
    if !is_safe_rev(sha) {
        return Err("invalid revision".to_string());
    }
    let out = run_git(
        cwd,
        &[
            "diff-tree",
            "--no-commit-id",
            "-r",
            "--root",
            "-z",
            "-M",
            "--name-status",
            sha,
            "--",
        ],
    )
    .await?;
    Ok(parse_name_status_z(&out))
}

pub async fn get_file_at_rev(cwd: &str, rev: &str, rel_path: &str) -> GitFileAtRev {
    if !is_safe_rev(rev) {
        return GitFileAtRev {
            ok: false,
            exists: false,
            is_binary: false,
            content: String::new(),
            error: Some("invalid revision".to_string()),
        };
    }
    if safe_resolve(cwd, rel_path).is_none() {
        return GitFileAtRev {
            ok: false,
            exists: false,
            is_binary: false,
            content: String::new(),
            error: Some("path escapes repository root".to_string()),
        };
    }
    let mut parts: Vec<&str> = Vec::new();
    for p in rel_path.split('/') {
        if p.is_empty() || p == "." {
            continue;
        }
        if p == ".." {
            parts.pop();
            continue;
        }
        parts.push(p);
    }
    let clean_rel = parts.join("/");
    let spec = format!("{rev}:{clean_rel}");
    match run_git(cwd, &["cat-file", "-s", &spec]).await {
        Ok(sz) => {
            if sz.trim().parse::<usize>().unwrap_or(0) > MAX_DIFF_BYTES {
                return GitFileAtRev {
                    ok: false,
                    exists: true,
                    is_binary: false,
                    content: String::new(),
                    error: Some("file too large to diff (>2 MB)".to_string()),
                };
            }
        }
        Err(_) => {
            return GitFileAtRev {
                ok: true,
                exists: false,
                is_binary: false,
                content: String::new(),
                error: None,
            };
        }
    }
    match run_git(cwd, &["show", &spec]).await {
        Ok(content) => {
            if content.contains('\0') {
                GitFileAtRev {
                    ok: true,
                    exists: true,
                    is_binary: true,
                    content: String::new(),
                    error: None,
                }
            } else {
                GitFileAtRev {
                    ok: true,
                    exists: true,
                    is_binary: false,
                    content,
                    error: None,
                }
            }
        }
        Err(_) => GitFileAtRev {
            ok: true,
            exists: false,
            is_binary: false,
            content: String::new(),
            error: None,
        },
    }
}

pub async fn compare_refs(cwd: &str, base: &str, head: &str, mode: &str) -> Result<GitCompare, String> {
    if !is_safe_rev(base) || !is_safe_rev(head) {
        return Err("invalid revision".to_string());
    }
    let spec_dots = format!("{base}...{head}");
    let counts = run_git(cwd, &["rev-list", "--left-right", "--count", &spec_dots]).await?;
    let mut parts = counts.trim().split('\t');
    let behind = parts.next().and_then(|s| s.parse().ok()).unwrap_or(0);
    let ahead = parts.next().and_then(|s| s.parse().ok()).unwrap_or(0);
    let merge_base = run_git(cwd, &["merge-base", base, head])
        .await
        .ok()
        .map(|s| s.trim().to_string());
    let out = if mode == "two" {
        run_git(cwd, &["diff", "-z", "-M", "--name-status", base, head, "--"]).await?
    } else {
        run_git(cwd, &["diff", "-z", "-M", "--name-status", &spec_dots, "--"]).await?
    };
    Ok(GitCompare {
        ahead,
        behind,
        merge_base,
        files: parse_name_status_z(&out),
    })
}

pub fn directory_size_bytes(path: &Path) -> u64 {
    let Ok(rd) = std::fs::read_dir(path) else {
        return 0;
    };
    let mut total = 0u64;
    for entry in rd.flatten() {
        let Ok(ft) = entry.file_type() else {
            continue;
        };
        if ft.is_symlink() {
            continue;
        }
        if ft.is_dir() {
            total = total.saturating_add(directory_size_bytes(&entry.path()));
        } else if ft.is_file() {
            total = total.saturating_add(entry.metadata().map_or(0, |m| m.len()));
        }
    }
    total
}

fn run_git_sync_in(dir: &Path, args: &[&str]) -> Result<String, String> {
    if !dir.is_dir() {
        return Err(format!("cwd does not exist: {}", dir.display()));
    }
    let out = std::process::Command::new("git")
        .arg("-c")
        .arg("protocol.file.allow=never")
        .args(args)
        .current_dir(dir)
        .env("GIT_TERMINAL_PROMPT", "0")
        .output()
        .map_err(|e| e.to_string())?;
    if out.status.success() {
        Ok(String::from_utf8_lossy(&out.stdout).into_owned())
    } else {
        let err = String::from_utf8_lossy(&out.stderr).trim().to_string();
        Err(if err.is_empty() {
            format!("git exited {}", out.status)
        } else {
            err
        })
    }
}

/// Returns true if `cwd` is inside a git working tree (synchronous helper for project discovery).
pub fn is_repo_sync(cwd: &Path) -> bool {
    run_git_sync_in(cwd, &["rev-parse", "--is-inside-work-tree"])
        .is_ok_and(|s| s.trim() == "true")
}

/// Resolves the root of the checkout containing `cwd`, including linked worktrees.
pub fn checkout_root_sync(cwd: &Path) -> Option<PathBuf> {
    run_git_sync_in(cwd, &["rev-parse", "--show-toplevel"])
        .ok()
        .map(|s| PathBuf::from(s.trim()))
}

/// Resolves the main repository root (or top-level working tree) for `cwd`.
pub fn main_repo_sync(cwd: &Path) -> Option<PathBuf> {
    let common = run_git_sync_in(cwd, &["rev-parse", "--path-format=absolute", "--git-common-dir"])
        .ok()?;
    let p = PathBuf::from(common.trim());
    if p.file_name().and_then(|n| n.to_str()) == Some(".git") {
        p.parent().map(Path::to_path_buf)
    } else {
        checkout_root_sync(cwd)
    }
}

/// Initializes a standalone git repository in `cwd` if `.git` does not exist yet
/// (checked with `symlink_metadata` to avoid following dangling symlinks). When
/// `first_commit` is provided, creates an initial empty commit so worktrees can
/// branch immediately.
pub fn init_repo_sync(cwd: &Path, first_commit: Option<&str>) -> bool {
    if !cwd.is_dir() || cwd.join(".git").symlink_metadata().is_ok() {
        return false;
    }
    let base_args = [
        "-c",
        "commit.gpgsign=false",
        "-c",
        "user.name=Munder Difflin",
        "-c",
        "user.email=hive@local",
    ];
    let mut init_args: Vec<&str> = base_args.to_vec();
    init_args.extend(["init", "-q", "--template="]);
    if run_git_sync_in(cwd, &init_args).is_err() {
        return false;
    }
    if let Some(msg) = first_commit {
        let mut commit_args: Vec<&str> = base_args.to_vec();
        commit_args.extend(["commit", "-q", "--allow-empty", "--no-verify", "-m", msg]);
        if run_git_sync_in(cwd, &commit_args).is_err() {
            return false;
        }
    }
    true
}

/// Creates a git worktree at `worktree_dir` branched from `repo_dir`.
pub fn add_worktree_sync(
    repo_dir: &Path,
    worktree_dir: &Path,
    branch: &str,
    base_branch: Option<&str>,
) -> Result<(), String> {
    if !is_safe_rev(branch) {
        return Err("invalid worktree branch name".to_string());
    }
    if let Some(b) = base_branch
        && !is_safe_rev(b)
    {
        return Err("invalid base branch name".to_string());
    }
    if let Some(parent) = worktree_dir.parent() {
        std::fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    }
    let wt_str = worktree_dir.to_string_lossy().into_owned();
    let mut args = vec!["worktree", "add", "-b", branch, &wt_str];
    if let Some(b) = base_branch.filter(|s| !s.is_empty()) {
        args.push(b);
    }
    run_git_sync_in(repo_dir, &args).map(|_| ())
}

/// Best-effort cleanup of an unused launch worktree. Git retains dirty or locked trees.
pub fn remove_worktree_sync(repo_dir: &Path, worktree_dir: &Path) {
    let _ = try_remove_worktree_strict_sync(repo_dir, worktree_dir);
}

/// Returns the current branch name in `cwd`, or `None` when detached / non-git.
pub fn branch_sync(cwd: &Path) -> Option<String> {
    run_git_sync_in(cwd, &["symbolic-ref", "--quiet", "--short", "HEAD"])
        .ok()
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty())
}

/// Returns `true` when `cwd` has uncommitted / untracked changes.
pub fn status_dirty_sync(cwd: &Path) -> Result<bool, String> {
    run_git_sync_in(cwd, &["status", "--porcelain"]).map(|s| !s.trim().is_empty())
}

pub fn head_commit_sync(repo: &Path) -> Option<String> {
    run_git_sync_in(repo, &["rev-parse", "--verify", "HEAD^{commit}"]).ok()
        .map(|output| output.trim().to_owned())
}

pub fn contains_commit_sync(repo: &Path, base: &str, commit: &str) -> bool {
    is_safe_rev(base) && matches!(commit.len(), 40 | 64)
        && commit.bytes().all(|byte| byte.is_ascii_hexdigit())
        && run_git_sync_in(repo, &["merge-base", "--is-ancestor", commit, base]).is_ok()
}

/// Proves that a separate base commit contains the worker's delivered content.
/// Project scratch is private to the worker unless a card names a file in it.
pub fn equivalent_worker_delivery_sync(
    repo: &Path, base: &str, worker: &str, required: &[&str],
) -> Option<String> {
    if !is_safe_rev(base) || required.is_empty()
        || !matches!(worker.len(), 40 | 64) || !worker.bytes().all(|b| b.is_ascii_hexdigit())
    {
        return None;
    }
    let tip = run_git_sync_in(repo, &["rev-parse", "--verify", &format!("{base}^{{commit}}")]).ok()?;
    let tip = tip.trim();
    let common = run_git_sync_in(repo, &["merge-base", tip, worker]).ok()?;
    let changed = run_git_sync_in(repo, &[
        "diff", "--name-only", "--no-renames", "-z", common.trim(), worker,
        "--", ".", ":(top,glob,exclude)scratch/**",
    ]).ok()?;

    let mut args = vec!["--literal-pathspecs", "ls-tree", "-r", "--name-only", "-z", worker, "--"];
    args.extend_from_slice(required);
    let committed = run_git_sync_in(repo, &args).ok()?;
    if required.iter().any(|path| !committed.split('\0').any(|entry| entry == *path)) {
        return None;
    }

    let mut paths: Vec<_> = changed.split_terminator('\0').collect();
    paths.extend_from_slice(required);
    paths.sort_unstable();
    paths.dedup();
    for source in [Some(worker), None] {
        let mut args = vec!["--literal-pathspecs", "diff", "--quiet", "--no-ext-diff", "--no-textconv", tip];
        args.extend(source);
        args.push("--");
        args.extend(&paths);
        run_git_sync_in(repo, &args).ok()?;
    }
    // Git diff ignores untracked files. Check for files resurrected at deleted paths.
    let mut args = vec!["--literal-pathspecs", "ls-files", "--others", "-z", "--"];
    args.extend(&paths);
    run_git_sync_in(repo, &args).ok()?.is_empty().then(|| tip.to_owned())
}

pub fn changed_files_in_commit_sync(repo: &Path, commit: &str) -> Vec<String> {
    if !matches!(commit.len(), 40 | 64) || !commit.bytes().all(|byte| byte.is_ascii_hexdigit()) {
        return Vec::new();
    }
    run_git_sync_in(repo, &[
        "diff-tree", "--root", "--no-commit-id", "--name-only", "--diff-filter=AMR",
        "-r", "-z", commit, "--",
    ]).map(|output| output.split('\0').filter(|path| !path.is_empty()).take(32).map(str::to_owned).collect())
        .unwrap_or_default()
}

/// Counts commits on `HEAD` ahead of `base_branch` in `cwd`.
pub fn commits_ahead_sync(cwd: &Path, base_branch: &str) -> Option<usize> {
    if !is_safe_rev(base_branch) {
        return None;
    }
    let range = format!("{base_branch}..HEAD");
    run_git_sync_in(cwd, &["rev-list", "--count", &range])
        .ok()
        .and_then(|s| s.trim().parse::<usize>().ok())
}

/// Returns `true` when the working tree at `HEAD` has no diff against `base_branch`.
pub fn diff_quiet_sync(cwd: &Path, base_branch: &str) -> Option<bool> {
    if !is_safe_rev(base_branch) {
        return None;
    }
    run_git_sync_in(cwd, &["diff", "--quiet", base_branch, "HEAD"])
        .ok()
        .map(|_| true)
        .or_else(|| {
            let out = std::process::Command::new("git")
                .arg("-c")
                .arg("protocol.file.allow=never")
                .args(["diff", "--quiet", base_branch, "HEAD"])
                .current_dir(cwd)
                .env("GIT_TERMINAL_PROMPT", "0")
                .output()
                .ok()?;
            match out.status.code() {
                Some(0) => Some(true),
                Some(1) => Some(false),
                _ => None,
            }
        })
}

/// Lists non-empty nested git repositories or gitlinks inside `wt_path`.
pub fn nested_repos_sync(wt_path: &Path) -> Result<Vec<String>, String> {
    let mut paths = Vec::new();
    let stage = run_git_sync_in(wt_path, &["ls-files", "--stage"])?;
    for line in stage.lines() {
        if line.starts_with("160000 ")
            && let Some((_, rel)) = line.split_once('\t')
        {
            let full = wt_path.join(rel);
            if full
                .read_dir()
                .is_ok_and(|mut rd| rd.next().is_some())
            {
                paths.push(rel.to_string());
            }
        }
    }
    let status = run_git_sync_in(wt_path, &["status", "--porcelain"])?;
    for line in status.lines() {
        let trimmed = line.trim_end();
        if let Some(rel) = trimmed.strip_prefix("?? ") {
            let rel_clean = rel.trim_end_matches('/');
            let cand = wt_path.join(rel_clean);
            if cand.is_dir() && cand.join(".git").symlink_metadata().is_ok() {
                paths.push(rel_clean.to_string());
            }
        }
    }
    Ok(paths)
}

/// Strictly removes a git worktree via `git worktree remove --force` WITHOUT falling back to
/// recursive directory deletion on error. Returns `Err((reason, refused))`.
pub fn try_remove_worktree_strict_sync(
    repo_dir: &Path,
    worktree_dir: &Path,
) -> Result<(), (String, bool)> {
    let wt_str = worktree_dir.to_string_lossy().into_owned();
    if let Err(err) = run_git_sync_in(repo_dir, &["worktree", "remove", &wt_str]) {
        let refused = err.contains("contains modified or untracked files")
            || err.contains("Permission denied")
            || err.contains("submodules");
        return Err((err, refused));
    }
    if worktree_dir.exists() {
        return Err(("worktree directory still exists".to_string(), false));
    }
    Ok(())
}

/// Deletes `branch` in `repo_dir` only when it has 0 commits ahead of `base_branch`.
/// Returns `Ok(true)` if deleted, `Ok(false)` if kept because commits remain unmerged.
pub fn delete_branch_if_merged_sync(
    repo_dir: &Path,
    branch: &str,
    base_branch: &str,
) -> Result<bool, String> {
    if !is_safe_rev(branch) || !is_safe_rev(base_branch) || branch == base_branch {
        return Ok(false);
    }
    let range = format!("{base_branch}..{branch}");
    let ahead = run_git_sync_in(repo_dir, &["rev-list", "--count", &range])
        .ok()
        .and_then(|s| s.trim().parse::<usize>().ok());
    if ahead == Some(0) {
        run_git_sync_in(repo_dir, &["branch", "-d", branch])?;
        return Ok(true);
    }
    Ok(false)
}

const WORKER_RUNTIME_PATHS: &[&str] = &["**/.pw/**", "**/.playwright-cli/**", "**/node_modules/**"];

fn worker_runtime_paths(exclude: bool) -> Vec<String> {
    let magic = if exclude { ":(glob,exclude)" } else { ":(glob)" };
    WORKER_RUNTIME_PATHS.iter().map(|path| format!("{magic}{path}")).collect()
}

/// Checks the staged index and commits on the worker branch for generated runtime files.
pub fn check_worker_integration_sync(cwd: &Path, base: &str) -> Result<(), String> {
    if !is_safe_rev(base) {
        return Err("invalid worker base branch".into());
    }
    let paths = worker_runtime_paths(false);
    let range = format!("{base}..HEAD");
    let staged = ["diff", "--name-only", "--no-renames", "--diff-filter=ACMRTUXB", "-z", "--cached", "--"];
    // A cache added and removed in separate commits would still enter project history.
    let history = ["log", "--full-history", "--format=", "--name-only", "--no-renames", "--diff-filter=ACMRTUXB", "-z", &range, "--"];
    for check in [staged.as_slice(), history.as_slice()] {
        let mut args = check.to_vec();
        args.extend(paths.iter().map(String::as_str));
        let output = run_git_sync_in(cwd, &args)?;
        if let Some(path) = output.split('\0').map(str::trim).find(|path| !path.is_empty()) {
            return Err(format!("Keep browser and dependency caches out of the integration. Review {path:?} in the worker history or index."));
        }
    }
    Ok(())
}

pub fn worker_deliverables_dirty_sync(cwd: &Path) -> Result<bool, String> {
    let paths = worker_runtime_paths(true);
    let mut args = vec!["status", "--porcelain", "--", "."];
    args.extend(paths.iter().map(String::as_str));
    run_git_sync_in(cwd, &args).map(|status| !status.trim().is_empty())
}

/// Saves worktree changes except generated browser and dependency caches.
pub fn commit_worker_changes_sync(cwd: &Path, base: &str, message: &str) -> Result<bool, String> {
    check_worker_integration_sync(cwd, base)?;
    if !worker_deliverables_dirty_sync(cwd)? {
        return Ok(false);
    }
    let paths = worker_runtime_paths(true);
    let mut args = vec!["add", "-A", "--", "."];
    args.extend(paths.iter().map(String::as_str));
    run_git_sync_in(cwd, &args)?;
    check_worker_integration_sync(cwd, base)?;
    commit_index_sync(cwd, message)?;
    Ok(true)
}

/// Stages and commits any dirty changes in `cwd`.
pub fn commit_all_sync(cwd: &Path, message: &str) -> Result<bool, String> {
    if !status_dirty_sync(cwd)? {
        return Ok(false);
    }
    run_git_sync_in(cwd, &["add", "-A"])?;
    commit_index_sync(cwd, message)?;
    Ok(true)
}

fn commit_index_sync(cwd: &Path, message: &str) -> Result<(), String> {
    run_git_sync_in(
        cwd,
        &[
            "-c",
            "commit.gpgsign=false",
            "-c",
            "user.name=Munder Difflin",
            "-c",
            "user.email=hive@local",
            "commit",
            "-q",
            "--no-verify",
            "-m",
            message,
        ],
    )?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn git_detects_non_repo_and_repo() {
        let dir = std::env::temp_dir().join(format!(
            "md-git-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        std::fs::create_dir_all(&dir).unwrap();
        let path_str = dir.to_string_lossy().into_owned();
        assert!(!is_repo(&path_str).await);

        let init = Command::new("git")
            .args(["init", "-q"])
            .current_dir(&dir)
            .status()
            .await
            .unwrap();
        assert!(init.success());
        assert!(is_repo(&path_str).await);
        assert!(main_repo(&path_str).await.is_some());

        std::fs::remove_dir_all(&dir).ok();
    }

    #[test]
    fn init_repo_worktree_and_commit_all_work() {
        let root = std::env::temp_dir().join(format!(
            "md-git-wt-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let proj = root.join("proj");
        let wt = root.join("wt-1");
        std::fs::create_dir_all(&proj).unwrap();
        assert!(!is_repo_sync(&proj));
        assert!(init_repo_sync(&proj, Some("Project folder made by Munder Difflin")));
        assert!(is_repo_sync(&proj));
        assert_eq!(
            main_repo_sync(&proj).and_then(|p| p.canonicalize().ok()),
            proj.canonicalize().ok()
        );

        add_worktree_sync(&proj, &wt, "temp-worker-1", None).unwrap();
        assert!(is_repo_sync(&wt));
        std::fs::write(wt.join("hello.txt"), "anvil").unwrap();
        remove_worktree_sync(&proj, &wt);
        assert_eq!(std::fs::read_to_string(wt.join("hello.txt")).unwrap(), "anvil");
        assert!(commit_all_sync(&wt, "temp work").unwrap());
        assert!(!commit_all_sync(&wt, "nothing left").unwrap());

        std::fs::remove_dir_all(&root).ok();
    }

    #[test]
    fn worker_integration_excludes_runtime_files_and_rejects_staged_or_committed_caches() {
        let root = std::env::temp_dir().join(format!("md-git-worker-{}", std::process::id()));
        let repo = root.join("project");
        let worktree = root.join("worker");
        std::fs::create_dir_all(&repo).unwrap();
        assert!(init_repo_sync(&repo, Some("Project")));
        let base = branch_sync(&repo).unwrap();
        add_worktree_sync(&repo, &worktree, "temp/worker", Some(&base)).unwrap();
        for path in [".pw/browsers/browser", "assets/node_modules/pkg.js", ".playwright-cli/run"] {
            let file = worktree.join(path);
            std::fs::create_dir_all(file.parent().unwrap()).unwrap();
            std::fs::write(file, "scratch").unwrap();
        }
        std::fs::write(worktree.join("evidence.md"), "verified artifact").unwrap();
        assert!(commit_worker_changes_sync(&worktree, &base, "Worker artifact").unwrap());
        assert_eq!(run_git_sync_in(&worktree, &["ls-tree", "-r", "--name-only", "HEAD"]).unwrap().trim(), "evidence.md");
        assert!(!worker_deliverables_dirty_sync(&worktree).unwrap());
        assert!(worktree.join(".pw/browsers/browser").is_file());
        run_git_sync_in(&worktree, &["add", "--", ".pw"]).unwrap();
        assert!(commit_worker_changes_sync(&worktree, &base, "Refuse cache").is_err());
        commit_index_sync(&worktree, "Manually staged cache").unwrap();
        assert!(check_worker_integration_sync(&worktree, &base).is_err());
        run_git_sync_in(&worktree, &["rm", "--cached", "-r", "--", ".pw"]).unwrap();
        commit_index_sync(&worktree, "Removed cache from the tip").unwrap();
        assert!(check_worker_integration_sync(&worktree, &base).is_err());
        std::fs::remove_dir_all(root).ok();
    }

}
