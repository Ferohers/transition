//! Pin, install, and track GitHub skills approved through the Office queue.

use super::*;

#[derive(Clone, Debug, Deserialize, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct ExternalPin {
    pub commit: String,
    branch: String,
    path: String,
    object: String,
    pub review_url: String,
    #[serde(default)]
    scripts: Vec<String>,
}

pub(crate) fn valid_repository(repository: &str) -> bool {
    repository.len() <= 140 && repository.split('/').count() == 2 && valid_path(repository)
}

pub(crate) async fn pin_external(repository: &str, name: &str) -> Result<ExternalPin, String> {
    let (branch, commit, entries) = md_git::github_publisher_tree(repository, None).await?;
    if !valid_hash(&commit, 40) || !valid_path(&branch) {
        return Err("The publisher returned an unsupported branch or commit.".into());
    }
    let objects = entries
        .into_iter()
        .map(|entry| {
            (
                entry.path.clone(),
                GitEntry {
                    path: entry.path,
                    mode: entry.mode,
                    sha: entry.object,
                    size: None,
                },
            )
        })
        .collect();
    let snapshot = Snapshot { commit, objects };
    let path = locate_skill(&snapshot, name)?;
    let files = skill_files(&snapshot, &path).map_err(|e| e.to_string())?;
    let scripts = files.iter().filter(|(name, entry)|
        name.starts_with("scripts/") || entry.mode == "100755"
    ).map(|(name, _)| name.clone()).collect();
    let markdown_entry = files
        .into_iter()
        .find(|(relative, _)| relative == "SKILL.md")
        .ok_or("Publisher skill has no SKILL.md.")?;
    let client = github_client().map_err(|e| e.to_string())?;
    let markdown = download_skill(&client, repository, &snapshot.commit, vec![markdown_entry])
        .await
        .map_err(|e| e.to_string())?;
    if !markdown
        .first()
        .and_then(|file| std::str::from_utf8(&file.bytes).ok())
        .is_some_and(|body| skill_name(body) == Some(name))
    {
        return Err("Publisher SKILL.md has a different name.".into());
    }
    let object = snapshot
        .objects
        .get(&path)
        .ok_or("Publisher skill moved.")?
        .sha
        .clone();
    let kind = if path == "SKILL.md" { "blob" } else { "tree" };
    Ok(ExternalPin {
        branch,
        review_url: format!("{GITHUB}/{repository}/{kind}/{}/{path}", snapshot.commit),
        path,
        object,
        commit: snapshot.commit,
        scripts,
    })
}

fn locate_skill(snapshot: &Snapshot, name: &str) -> Result<String, String> {
    let mut matches = snapshot
        .objects
        .iter()
        .filter(|(path, entry)| {
            entry.mode == "040000"
                && valid_path(path)
                && path.rsplit('/').next() == Some(name)
                && snapshot.objects.contains_key(&format!("{path}/SKILL.md"))
        })
        .map(|(path, _)| path.as_str());
    match (matches.next(), matches.next()) {
        (Some(path), None) => Ok(path.into()),
        (None, _) if snapshot.objects.contains_key("SKILL.md") => Ok("SKILL.md".into()),
        (None, _) => Err("No matching skill folder was found in the publisher repository.".into()),
        _ => Err("The publisher has several folders with this skill name.".into()),
    }
}

pub(crate) struct ExternalDownload {
    request: ApplyUpstream,
    record: InstalledPublisher,
    files: Vec<DownloadedFile>,
}

impl ExternalDownload {
    pub(crate) fn install(self, home: &Path) -> Result<String, String> {
        promote_download(home, None, self.request, self.record, self.files)
    }
}

pub(crate) fn already_installed(
    home: &Path,
    repository: &str,
    name: &str,
    pinned: &ExternalPin,
) -> Result<Option<String>, String> {
    let current = installed_skill_revision(&home.join(".agents/skills").join(name))?;
    let Some(current) = current else {
        return Ok(None);
    };
    let matching = installed_publisher(home, name, &current).is_some_and(|record| {
        record.repository == repository
            && record.path == pinned.path
            && record.object == pinned.object
            && record.commit == pinned.commit
            && record.branch.as_deref() == Some(&pinned.branch)
    });
    if matching {
        Ok(Some(current))
    } else {
        Err("The shared inventory already has a skill with this name.".into())
    }
}

pub(crate) async fn download_external(
    repository: &str,
    name: &str,
    pinned: &ExternalPin,
) -> Result<ExternalDownload, String> {
    let source = InstalledPublisher {
        repository: repository.into(),
        path: pinned.path.clone(),
        commit: pinned.commit.clone(),
        object: pinned.object.clone(),
        previous_version: None,
        branch: Some(pinned.branch.clone()),
    };
    let publisher = publisher(name, source).ok_or("Invalid publisher source.")?;
    let pin = publisher.skills.get(name).ok_or("Invalid skill source.")?;
    let request = ApplyUpstream {
        name: name.into(),
        commit: pinned.commit.clone(),
        object: pinned.object.clone(),
        expected_version: None,
    };
    let (record, files) =
        checked_download(&request, &publisher, pin, Some(pinned.branch.clone())).await?;
    Ok(ExternalDownload {
        request,
        record,
        files,
    })
}

pub(super) fn publisher(name: &str, record: InstalledPublisher) -> Option<Publisher> {
    let branch = record.branch?;
    if !valid_repository(&record.repository) || !valid_path(&record.path) || !valid_path(&branch) {
        return None;
    }
    let pin = Pin {
        object: record.object,
        bundled_revision: String::new(),
        path: Some(record.path),
        baseline_commit: Some(record.commit.clone()),
    };
    Some(Publisher {
        repository: record.repository,
        branch,
        baseline_commit: record.commit,
        skill_root: None,
        versions_path: None,
        skills: BTreeMap::from([(name.into(), pin)]),
    })
}

pub(super) fn append_sources(sources: &mut SkillSources, home: &Path) {
    let Ok(entries) = fs::read_dir(home.join(".agents/office-skill-revisions")) else {
        return;
    };
    for entry in entries.flatten() {
        let name = entry.file_name().to_string_lossy().into_owned();
        if !md_core::repo_fs::is_safe_id(&name) || sources.find(&name).is_some() {
            continue;
        }
        let target = home.join(".agents/skills").join(&name);
        let Ok(Some(version)) = installed_skill_revision(&target) else {
            continue;
        };
        let Some(source) =
            installed_publisher(home, &name, &version).and_then(|record| publisher(&name, record))
        else {
            continue;
        };
        if let Some(group) = sources.publishers.iter_mut().find(|group| {
            group.repository.eq_ignore_ascii_case(&source.repository)
                && group.branch == source.branch
        }) {
            group.skills.extend(source.skills);
        } else {
            sources.publishers.push(source);
        }
    }
}
