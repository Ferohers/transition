//! Read a public publisher tree through Git's HTTPS transport.

use std::{
    path::{Path, PathBuf},
    process::Stdio,
    time::Duration,
};
use tokio::{io::AsyncReadExt, process::Command};

const TREE_BYTES: u64 = 8 * 1024 * 1024;

pub struct PublisherTreeEntry {
    pub path: String,
    pub mode: String,
    pub object: String,
}

struct Scratch(PathBuf);

impl Drop for Scratch {
    fn drop(&mut self) {
        let _ = std::fs::remove_dir_all(&self.0);
    }
}

async fn read_git(dir: &Path, args: &[&str]) -> Result<String, String> {
    let mut child = Command::new("git");
    child
        .args([
            "-c",
            "protocol.allow=never",
            "-c",
            "protocol.https.allow=always",
            "-c",
            "http.followRedirects=false",
            "-c",
            "credential.helper=",
        ])
        .args(args)
        .current_dir(dir)
        .env("GIT_TERMINAL_PROMPT", "0")
        .env("GIT_CONFIG_NOSYSTEM", "1")
        .env("GIT_CONFIG_GLOBAL", "/dev/null")
        .env_remove("GIT_CONFIG_COUNT")
        .env_remove("GIT_CONFIG_PARAMETERS")
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .stdin(Stdio::null())
        .stderr(Stdio::null())
        .stdout(Stdio::piped())
        .kill_on_drop(true);
    let mut child = child.spawn().map_err(|error| error.to_string())?;
    let stdout = child.stdout.take().ok_or("Git output is unavailable.")?;
    let mut bytes = Vec::new();
    stdout
        .take(TREE_BYTES + 1)
        .read_to_end(&mut bytes)
        .await
        .map_err(|error| error.to_string())?;
    if bytes.len() as u64 > TREE_BYTES {
        return Err("Publisher tree exceeds the output limit.".into());
    }
    if !child
        .wait()
        .await
        .map_err(|error| error.to_string())?
        .success()
    {
        return Err("Could not read the publisher repository over Git HTTPS.".into());
    }
    String::from_utf8(bytes).map_err(|_| "Publisher tree contains an unsupported path.".into())
}

pub async fn github_publisher_tree(
    repository: &str,
    branch: Option<&str>,
) -> Result<(String, String, Vec<PublisherTreeEntry>), String> {
    let safe = |value: &str| {
        value.split('/').all(|part| {
            !part.is_empty()
                && !part.starts_with('-')
                && part != "."
                && part != ".."
                && part
                    .bytes()
                    .all(|byte| byte.is_ascii_alphanumeric() || b"._-".contains(&byte))
        })
    };
    if !safe(repository) || repository.split('/').count() != 2 || !branch.is_none_or(safe) {
        return Err("Invalid publisher repository or branch.".into());
    }
    let root = std::env::temp_dir().join(format!("md-publisher-git-{}", uuid::Uuid::new_v4()));
    std::fs::create_dir(&root).map_err(|error| error.to_string())?;
    let tmp = Scratch(root);
    let url = format!("https://github.com/{repository}.git");
    tokio::time::timeout(Duration::from_secs(20), async {
        let mut args = vec![
            "clone",
            "--quiet",
            "--bare",
            "--depth=1",
            "--filter=blob:none",
            "--single-branch",
            "--no-tags",
        ];
        if let Some(branch) = branch {
            args.extend(["--branch", branch]);
        }
        args.extend(["--", &url, "publisher"]);
        read_git(&tmp.0, &args).await?;
        let repo = tmp.0.join("publisher");
        let branch = read_git(&repo, &["symbolic-ref", "--short", "HEAD"])
            .await?
            .trim()
            .to_string();
        let commit = read_git(&repo, &["rev-parse", "HEAD"])
            .await?
            .trim()
            .to_string();
        let tree = read_git(&repo, &["ls-tree", "-rtz", "HEAD"]).await?;
        let mut entries = Vec::new();
        for line in tree.split_terminator('\0') {
            let (information, path) = line
                .split_once('\t')
                .ok_or("Invalid publisher Git tree entry.")?;
            let mut fields = information.split_whitespace();
            let mode = fields
                .next()
                .ok_or("Missing publisher Git tree entry mode.")?;
            let object = fields
                .nth(1)
                .ok_or("Missing publisher Git tree entry object.")?;
            entries.push(PublisherTreeEntry {
                path: path.into(),
                mode: mode.into(),
                object: object.into(),
            });
        }
        Ok((branch, commit, entries))
    })
    .await
    .map_err(|_| "Publisher Git request timed out.".to_string())?
}
