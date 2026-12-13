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

#[derive(Clone, Debug, PartialEq, Eq)]
pub(crate) struct ParsedCustomSource {
    pub repository: String,
    pub skill: Option<String>,
}

pub(crate) fn parse_custom_skill_source(
    raw: &str,
    explicit_skill: Option<&str>,
) -> Result<ParsedCustomSource, String> {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        return Err("Paste a skills.sh or GitHub URL (e.g. https://skills.sh/owner/repo/skill).".into());
    }
    let explicit = explicit_skill
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(ToString::to_string);

    // Support pasted `npx skills add <owner/repo|url> [--skill <name>]` commands.
    let mut target = trimmed.to_string();
    let mut cli_skill: Option<String> = None;
    let tokens: Vec<&str> = trimmed.split_whitespace().collect();
    if tokens.len() >= 2 && (tokens[0] == "npx" || tokens[0] == "skills" || tokens[0] == "pnpx" || tokens[0] == "bunx") {
        let mut idx = 0;
        while idx < tokens.len() {
            let tok = tokens[idx];
            if matches!(tok, "--skill" | "-s") && idx + 1 < tokens.len() {
                cli_skill = Some(tokens[idx + 1].trim_matches(['"', '\'']).to_string());
                idx += 2;
                continue;
            }
            if let Some(val) = tok.strip_prefix("--skill=") {
                cli_skill = Some(val.trim_matches(['"', '\'']).to_string());
            } else if !tok.starts_with('-')
                && !matches!(tok, "npx" | "pnpx" | "bunx" | "skills" | "add" | "use" | "install" | "-y")
            {
                target = tok.trim_matches(['"', '\'']).to_string();
            }
            idx += 1;
        }
    }

    let cleaned = target
        .split(['?', '#'])
        .next()
        .unwrap_or(&target)
        .trim()
        .trim_end_matches('/');

    let (repo_part, path_skill) = if let Some(rest) = cleaned
        .strip_prefix("https://skills.sh/")
        .or_else(|| cleaned.strip_prefix("https://www.skills.sh/"))
        .or_else(|| cleaned.strip_prefix("http://skills.sh/"))
        .or_else(|| cleaned.strip_prefix("http://www.skills.sh/"))
        .or_else(|| cleaned.strip_prefix("skills.sh/"))
        .or_else(|| cleaned.strip_prefix("www.skills.sh/"))
    {
        let parts: Vec<&str> = rest.split('/').filter(|s| !s.is_empty()).collect();
        if parts.len() < 2 {
            return Err("skills.sh link must include owner/repo (e.g. https://skills.sh/owner/repo/skill).".into());
        }
        let repo = format!("{}/{}", parts[0], parts[1].trim_end_matches(".git"));
        let skill = parts.get(2).map(|s| (*s).to_string());
        (repo, skill)
    } else if let Some(rest) = cleaned
        .strip_prefix("https://github.com/")
        .or_else(|| cleaned.strip_prefix("https://www.github.com/"))
        .or_else(|| cleaned.strip_prefix("http://github.com/"))
        .or_else(|| cleaned.strip_prefix("github.com/"))
    {
        let parts: Vec<&str> = rest.split('/').filter(|s| !s.is_empty()).collect();
        if parts.len() < 2 {
            return Err("GitHub link must include owner/repo.".into());
        }
        let repo = format!("{}/{}", parts[0], parts[1].trim_end_matches(".git"));
        let skill = if parts.len() >= 5 && matches!(parts[2], "tree" | "blob") {
            let tail = &parts[4..];
            let candidate = if tail.last().is_some_and(|s| s.eq_ignore_ascii_case("SKILL.md")) {
                tail.get(tail.len().saturating_sub(2)).copied()
            } else {
                tail.last().copied()
            };
            candidate.filter(|s| !matches!(*s, "skills" | ".agents" | ".claude")).map(ToString::to_string)
        } else {
            None
        };
        (repo, skill)
    } else if let Some((repo_side, at_skill)) = cleaned.split_once('@') {
        (repo_side.trim_end_matches(".git").to_string(), Some(at_skill.to_string()))
    } else {
        let parts: Vec<&str> = cleaned.split('/').filter(|s| !s.is_empty()).collect();
        if parts.len() < 2 {
            return Err("Use https://skills.sh/owner/repo/skill, a GitHub repo URL, or owner/repo/skill.".into());
        }
        let repo = format!("{}/{}", parts[0], parts[1].trim_end_matches(".git"));
        let skill = parts.get(2).map(|s| (*s).to_string());
        (repo, skill)
    };

    if !valid_repository(&repo_part) {
        return Err(format!("Unsupported repository format: {repo_part}"));
    }
    let skill = explicit.or(cli_skill).or(path_skill);
    if let Some(ref s) = skill
        && !md_core::repo_fs::is_safe_id(s)
    {
        return Err(format!("Invalid skill name: {s}"));
    }
    Ok(ParsedCustomSource {
        repository: repo_part,
        skill,
    })
}

fn discover_skills_in_snapshot(snapshot: &Snapshot, repository: &str) -> Vec<(String, String)> {
    let mut found = Vec::new();
    for (path, entry) in &snapshot.objects {
        if entry.mode == "040000"
            && valid_path(path)
            && snapshot.objects.contains_key(&format!("{path}/SKILL.md"))
            && let Some(name) = path.rsplit('/').next()
            && md_core::repo_fs::is_safe_id(name)
        {
            found.push((name.to_string(), path.clone()));
        }
    }
    if found.is_empty() && snapshot.objects.contains_key("SKILL.md") {
        let fallback = repository.rsplit('/').next().unwrap_or("custom-skill");
        if md_core::repo_fs::is_safe_id(fallback) {
            found.push((fallback.to_string(), "SKILL.md".to_string()));
        }
    }
    found.sort_by(|a, b| a.0.cmp(&b.0).then_with(|| a.1.cmp(&b.1)));
    found.dedup_by(|a, b| a.0 == b.0);
    found
}

pub(crate) async fn custom_install_skill(
    state: &AppState,
    raw_source: &str,
    explicit_skill: Option<&str>,
) -> Value {
    let parsed = match parse_custom_skill_source(raw_source, explicit_skill) {
        Ok(p) => p,
        Err(error) => return json!({ "ok": false, "error": error }),
    };
    let Some(home) = dirs::home_dir() else {
        return json!({ "ok": false, "error": "User home directory is unavailable." });
    };
    let (branch, commit, entries) = match md_git::github_publisher_tree(&parsed.repository, None).await {
        Ok(tree) => tree,
        Err(error) => return json!({ "ok": false, "error": error }),
    };
    if !valid_hash(&commit, 40) || !valid_path(&branch) {
        return json!({ "ok": false, "error": "The publisher returned an unsupported branch or commit." });
    }
    let objects: BTreeMap<String, GitEntry> = entries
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
    let discovered = discover_skills_in_snapshot(&snapshot, &parsed.repository);
    if discovered.is_empty() {
        return json!({
            "ok": false,
            "error": format!("No SKILL.md folder was found in {}.", parsed.repository)
        });
    }

    let (skill_name_resolved, skill_path) = match parsed.skill.as_deref() {
        Some(requested) => {
            if let Some(hit) = discovered
                .iter()
                .find(|(n, _)| n.eq_ignore_ascii_case(requested))
            {
                hit.clone()
            } else if discovered.len() == 1 && discovered[0].1 == "SKILL.md" {
                (requested.to_string(), "SKILL.md".to_string())
            } else {
                let names: Vec<Value> = discovered
                    .iter()
                    .map(|(n, p)| json!({ "name": n, "path": p }))
                    .collect();
                return json!({
                    "ok": false,
                    "chooseSkill": true,
                    "repository": parsed.repository,
                    "skills": names,
                    "error": format!("Skill '{requested}' was not found in {}. Pick one of the available skills below.", parsed.repository),
                });
            }
        }
        None if discovered.len() == 1 => discovered[0].clone(),
        None => {
            let names: Vec<Value> = discovered
                .iter()
                .map(|(n, p)| json!({ "name": n, "path": p }))
                .collect();
            return json!({
                "ok": false,
                "chooseSkill": true,
                "repository": parsed.repository,
                "skills": names,
                "error": format!("{} contains {} skills. Pick which skill to install.", parsed.repository, names.len()),
            });
        }
    };

    let files = match skill_files(&snapshot, &skill_path) {
        Ok(f) => f,
        Err(error) => return json!({ "ok": false, "error": error.to_string() }),
    };
    let scripts: Vec<String> = files
        .iter()
        .filter(|(name, entry)| name.starts_with("scripts/") || entry.mode == "100755")
        .map(|(name, _)| name.clone())
        .collect();
    let Some(object) = snapshot.objects.get(&skill_path).map(|e| e.sha.clone()) else {
        return json!({ "ok": false, "error": "Publisher skill path could not be verified." });
    };
    let kind = if skill_path == "SKILL.md" { "blob" } else { "tree" };
    let pinned = ExternalPin {
        branch,
        review_url: format!("{GITHUB}/{}/{kind}/{}/{skill_path}", parsed.repository, snapshot.commit),
        path: skill_path,
        object,
        commit: snapshot.commit,
        scripts,
    };

    let target = home.join(".agents/skills").join(&skill_name_resolved);
    let installed_version = match already_installed(&home, &parsed.repository, &skill_name_resolved, &pinned) {
        Ok(Some(existing)) => {
            return json!({
                "ok": true,
                "alreadyInstalled": true,
                "name": skill_name_resolved,
                "path": target.to_string_lossy(),
                "repository": parsed.repository,
                "commit": pinned.commit,
                "reviewUrl": pinned.review_url,
                "version": existing,
                "restartAgents": false,
            });
        }
        Ok(None) => None,
        Err(_) => installed_skill_revision(&target).ok().flatten(),
    };

    let mut download = match download_external(&parsed.repository, &skill_name_resolved, &pinned).await {
        Ok(dl) => dl,
        Err(error) => return json!({ "ok": false, "error": error }),
    };
    download.request.expected_version = installed_version;

    let version = match download.install(&home) {
        Ok(ver) => ver,
        Err(error) => return json!({ "ok": false, "error": error }),
    };

    let mut store = state.config.lock();
    let cfg = store.read();
    let mut installed = cfg
        .extra
        .get("installedSkills")
        .and_then(|v| v.as_array())
        .cloned()
        .unwrap_or_default();
    let source_url = format!("https://skills.sh/{}/{}", parsed.repository, skill_name_resolved);
    installed.retain(|x| x.get("name").and_then(|v| v.as_str()) != Some(skill_name_resolved.as_str()));
    installed.push(json!({
        "name": skill_name_resolved,
        "url": source_url,
        "path": target.to_string_lossy(),
        "scope": "user",
    }));
    let _ = store.update(json!({ "installedSkills": installed }));

    json!({
        "ok": true,
        "name": skill_name_resolved,
        "path": target.to_string_lossy(),
        "repository": parsed.repository,
        "commit": pinned.commit,
        "reviewUrl": pinned.review_url,
        "scripts": pinned.scripts,
        "version": version,
        "restartAgents": true,
    })
}

#[cfg(test)]
mod custom_install_tests {
    use super::*;

    #[test]
    fn parses_skills_sh_github_and_cli_sources() {
        assert_eq!(
            parse_custom_skill_source("https://skills.sh/vercel-labs/agent-skills/web-design-guidelines", None).unwrap(),
            ParsedCustomSource {
                repository: "vercel-labs/agent-skills".into(),
                skill: Some("web-design-guidelines".into()),
            }
        );
        assert_eq!(
            parse_custom_skill_source("https://www.skills.sh/vercel-labs/agent-skills/", None).unwrap(),
            ParsedCustomSource {
                repository: "vercel-labs/agent-skills".into(),
                skill: None,
            }
        );
        assert_eq!(
            parse_custom_skill_source("npx skills add vercel-labs/agent-skills --skill web-design-guidelines", None).unwrap(),
            ParsedCustomSource {
                repository: "vercel-labs/agent-skills".into(),
                skill: Some("web-design-guidelines".into()),
            }
        );
        assert_eq!(
            parse_custom_skill_source("https://github.com/anthropics/skills/tree/main/skills/frontend-design", None).unwrap(),
            ParsedCustomSource {
                repository: "anthropics/skills".into(),
                skill: Some("frontend-design".into()),
            }
        );
        assert_eq!(
            parse_custom_skill_source("owner/repo/my-skill", None).unwrap(),
            ParsedCustomSource {
                repository: "owner/repo".into(),
                skill: Some("my-skill".into()),
            }
        );
        assert!(parse_custom_skill_source("https://skills.sh/../bad", None).is_err());
    }
}
