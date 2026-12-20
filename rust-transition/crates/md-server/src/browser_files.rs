//! Keep browser outputs inside the authenticated worker's write scope.
//! A download is bound to one click, never a lookup in a shared downloads folder.
use super::*;
use crate::routes_backup::ScratchDir;
use std::path::Component;

pub(super) fn valid_ref(raw: &str) -> bool {
    raw.strip_prefix('@')
        .unwrap_or(raw)
        .strip_prefix('e')
        .is_some_and(|digits| !digits.is_empty() && digits.bytes().all(|b| b.is_ascii_digit()))
}

// Catch direct requests for operator state in normalized file and command inputs.
// This steers provider tools. It does not replace OS process isolation.
pub(crate) fn targets_operator_session(input: &Value) -> bool {
    [
        "file_path",
        "filePath",
        "path",
        "AbsolutePath",
        "TargetFile",
        "DirectoryPath",
        "cwd",
        "workdir",
        "command",
        "cmd",
        "CommandLine",
    ]
    .iter()
    .filter_map(|key| input[*key].as_str())
    .any(|text| {
        text.contains("browser-runtime/operator/") || text.ends_with("browser-runtime/operator")
    })
}

fn destination(
    floor: &Path,
    agent: &str,
    project: Option<&Path>,
    cwd: &Path,
    raw: &str,
    download: bool,
) -> Result<PathBuf> {
    ensure!(
        md_core::repo_fs::is_safe_id(agent),
        "Invalid browser owner."
    );
    // On macOS $AGENT_DIR can start with /var while current_dir uses /private/var.
    // Resolve the trusted floor alias only, never a symlink supplied below it.
    let supplied_floor = floor;
    let floor = floor.canonicalize()?;
    let agent_dir = floor.join("hive/agents").join(agent);
    ensure!(
        md_core::repo_fs::safe_resolve(&floor.to_string_lossy(), &agent_dir.to_string_lossy())
            .as_ref()
            == Some(&agent_dir),
        "Invalid agent directory."
    );
    let scratch =
        crate::hive_commands_md::agent_scratch_dir(&agent_dir).map_err(anyhow::Error::msg)?;
    let path = Path::new(raw);
    ensure!(
        !raw.chars().any(char::is_control)
            && path.file_name().is_some()
            && !path.components().any(|c| c == Component::ParentDir),
        "Invalid browser output name."
    );
    let target = if download {
        ensure!(
            path.file_name()
                .is_some_and(|name| name == path.as_os_str())
                && !raw.starts_with('.'),
            "Download to a new non-hidden filename in $AGENT_DIR/tmp."
        );
        scratch.join(path)
    } else {
        cwd.join(path)
    };
    let target = match target.strip_prefix(supplied_floor) {
        Ok(relative) => floor.join(relative),
        Err(_) => target,
    };
    let root = if target.starts_with(&scratch) {
        &scratch
    } else {
        ensure!(
            !download,
            "Download to a filename in your private $AGENT_DIR/tmp."
        );
        let project =
            project.context("No assigned project. Save screenshots in $AGENT_DIR/tmp.")?;
        ensure!(
            project != floor
                && project != floor.join("hive")
                && project != floor.join("hive/projects")
                && !target.starts_with(floor.join("hive/agents"))
                && !project.starts_with(floor.join("hive/projects/brandkit")),
            "Save screenshots in your assigned project or $AGENT_DIR/tmp."
        );
        project
    };
    let rel = target
        .strip_prefix(root)
        .context("Save screenshots in your assigned project or $AGENT_DIR/tmp.")?;
    ensure!(
        !rel.as_os_str().is_empty() && !md_core::repo_fs::is_protected_control_file(rel),
        "Invalid browser output path."
    );
    if !download {
        ensure!(
            path.extension()
                .and_then(|s| s.to_str())
                .is_some_and(|s| matches!(s.to_ascii_lowercase().as_str(), "png" | "jpg" | "jpeg")),
            "Choose a .png, .jpg or .jpeg screenshot."
        );
    }
    let resolved = md_core::repo_fs::safe_resolve(&root.to_string_lossy(), &rel.to_string_lossy())
        .filter(|p| p == &target)
        .context("Invalid browser output path.")?;
    ensure!(
        !resolved.is_symlink() && (!resolved.exists() || (!download && resolved.is_file())),
        "Choose a new browser output filename."
    );
    Ok(resolved)
}

pub(super) async fn save(
    data: &Path,
    session: &Path,
    agent: &str,
    cwd: &Path,
    args: &[String],
    policy: &BrowseSessionPolicy,
) -> Result<String> {
    let download = args[0] == "download";
    let raw = args.last().context("Missing browser output name.")?;
    let resolve = || {
        destination(
            &policy.floor,
            agent,
            policy.assignment.as_deref(),
            cwd,
            raw,
            download,
        )
    };
    let target = resolve()?;
    let parent = target.parent().context("Missing output directory.")?;
    // The driver never writes to the final name. In particular a late file, symlink,
    // or failed download cannot truncate an existing deliverable.
    let stage = ScratchDir::new(parent, "browser-output")?;
    let file = stage.0.join(if download {
        "download"
    } else if target
        .extension()
        .is_some_and(|s| s.eq_ignore_ascii_case("png"))
    {
        "screen.png"
    } else {
        "screen.jpg"
    });
    let mut command = vec![args[0].clone()];
    if download {
        command.push(format!("@{}", args[1].trim_start_matches('@')));
    }
    command.push(file.to_string_lossy().into_owned());
    run_with_expiry(data, session, &command, false, policy.expire_days).await?;
    ensure!(resolve()? == target, "Browser output path changed.");
    let meta = fs::symlink_metadata(&file).context("Browser did not save the requested file.")?;
    ensure!(
        meta.is_file() && meta.len() > 0,
        "Browser did not produce a regular nonempty file."
    );
    if download {
        fs::hard_link(&file, &target)
            .context("Could not save download. Choose a fresh filename.")?;
    } else {
        fs::rename(&file, &target)?;
    }
    Ok(format!(
        "Saved {} bytes to {}\n",
        meta.len(),
        target.display()
    ))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn private_downloads_and_screen_paths_are_bound_to_the_caller() {
        let temp = ScratchDir::new(&env::temp_dir(), "browser-export").unwrap();
        let floor = temp.0.canonicalize().unwrap();
        let project = floor.join("hive/projects/design");
        let scratch = floor.join("hive/agents/designer/tmp");
        fs::create_dir_all(&project).unwrap();
        let save = |path: &Path, download| {
            destination(
                &floor,
                "designer",
                Some(&project),
                &project,
                path.to_str().unwrap(),
                download,
            )
        };
        assert_eq!(
            save(Path::new("frame.png"), false).unwrap(),
            project.join("frame.png")
        );
        assert_eq!(
            save(&scratch.join("check.png"), false).unwrap(),
            scratch.join("check.png")
        );
        assert_eq!(
            save(Path::new("source.jpeg"), true).unwrap(),
            scratch.join("source.jpeg")
        );
        for bad in [
            "hive/agents/other/tmp/x.png",
            "hive/projects/other/x.png",
            "hive/tasks.json",
            "hive/agents/designer/identity.md",
        ] {
            for download in [true, false] {
                assert!(save(&floor.join(bad), download).is_err());
            }
        }
        assert!(save(&project.join("file.jpg"), true).is_err());
        assert!(save(Path::new("../escape.jpg"), true).is_err());
        assert!(save(Path::new(".env"), true).is_err());
        assert!(save(Path::new("nested/other"), true).is_err());
        assert!(save(Path::new(".git/hooks/script.png"), false).is_err());
        fs::write(scratch.join("taken"), b"keep").unwrap();
        assert!(save(Path::new("taken"), true).is_err());
        assert!(
            destination(
                &floor,
                "designer",
                Some(&project),
                &floor,
                "hive/projects/other/test.png",
                false
            )
            .is_err()
        );
        #[cfg(unix)]
        {
            std::os::unix::fs::symlink(&project, scratch.join("link")).unwrap();
            assert!(save(Path::new("link/escape"), true).is_err());
            assert!(save(&scratch.join("link/check.png"), false).is_err());
        }
    }
}
