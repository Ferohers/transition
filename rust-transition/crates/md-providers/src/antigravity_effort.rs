//! Launch defaults and the Antigravity CLI's read-only model command.

use md_core::{config::AntigravityEffort, domain::ProviderKind};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    collections::HashMap,
    path::{Path, PathBuf},
    process::{Command, Stdio},
    sync::LazyLock,
    thread,
    time::{Duration, Instant, SystemTime},
};

const EFFORT_ENV: &str = "MD_AGY_EFFORT";
const PROBE_TTL: Duration = Duration::from_secs(600);

#[derive(Hash, PartialEq, Eq)]
struct ProbeScope {
    command: PathBuf,
    command_modified: Option<SystemTime>,
    settings: Option<[u8; 32]>,
    workspace_settings: Option<[u8; 32]>,
}

type ProbeCache = HashMap<ProbeScope, (Instant, AntigravityEffortSupport)>;
static EFFORT_CACHE: LazyLock<parking_lot::Mutex<ProbeCache>> =
    LazyLock::new(|| parking_lot::Mutex::new(HashMap::new()));

pub(crate) fn cli_effort(effort: AntigravityEffort) -> Option<&'static str> {
    match effort {
        AntigravityEffort::CliDefault => None,
        AntigravityEffort::Low => Some("low"),
        AntigravityEffort::Medium => Some("medium"),
        AntigravityEffort::High => Some("high"),
        AntigravityEffort::Xhigh => Some("xhigh"),
        AntigravityEffort::Max => Some("max"),
    }
}

pub fn launch_effort(args: &[String]) -> Option<&str> {
    let mut args = args.iter().map(String::as_str).take_while(|arg| *arg != "--");
    while let Some(arg) = args.next() {
        if arg == "--effort" {
            return args.next();
        }
        if let Some(value) = arg.strip_prefix("--effort=") {
            return Some(value);
        }
    }
    None
}

pub fn apply_office_effort(
    provider: &str,
    command: &str,
    args: &mut Vec<String>,
    env: &mut HashMap<String, String>,
    effort: AntigravityEffort,
    model_selected: bool,
    cwd: &Path,
) -> Option<String> {
    let effort_arg = cli_effort(effort);
    // OpenCode's bundled image helper is a separate AGY process.
    env.entry(EFFORT_ENV.into())
        .or_insert_with(|| effort_arg.unwrap_or("cli-default").into());
    if ProviderKind::parse(provider) != Some(ProviderKind::Antigravity)
        || Path::new(command.trim())
            .file_name()
            .and_then(|name| name.to_str())
            != Some("agy")
        || model_selected
        || args
            .iter()
            .take_while(|arg| arg.as_str() != "--")
            .any(|arg| {
                let option = arg
                    .split_once('=')
                    .map_or(arg.as_str(), |(option, _)| option);
                matches!(
                    option,
                    "--model"
                        | "-m"
                        | "--effort"
                        | "--agent"
                        | "--continue"
                        | "-c"
                        | "--conversation"
                        | "--resume"
                        | "-r"
                )
            })
    {
        return None;
    }
    let requested = effort_arg?;
    let Some(support) = cached_effort_support(command, cwd, env) else {
        return Some(format!("Agy could not verify {requested} effort. This launch will use the CLI default."));
    };
    let Some(applied) = support.resolve(effort) else {
        return support.adjustable.then(|| format!(
            "Agy cannot apply {requested} effort to the default model. Available levels: {}. This launch will use the CLI default.",
            support.available.join(", "),
        ));
    };
    args.insert(0, format!("--effort={applied}"));
    (applied != requested).then(|| format!(
        "Agy does not offer {requested} effort for the default model. This launch will use {applied}.",
    ))
}

fn cached_effort_support(
    command: &str,
    cwd: &Path,
    env: &HashMap<String, String>,
) -> Option<AntigravityEffortSupport> {
    let binary = Path::new(command);
    let resolved = if binary.is_absolute() {
        binary.canonicalize().ok()
    } else {
        let path = env.get("PATH").map(std::ffi::OsString::from).or_else(|| std::env::var_os("PATH"));
        path.and_then(|path| std::env::split_paths(&path)
            .map(|dir| dir.join(binary))
            .find(|path| path.is_file()))
            .and_then(|path| path.canonicalize().ok())
    };
    let Some(resolved) = resolved else { return probe_effort(command, cwd, env); };
    let settings = dirs::home_dir().and_then(|home| std::fs::read(
        home.join(".gemini/antigravity-cli/settings.json"),
    ).ok()).map(|bytes| Sha256::digest(bytes).into());
    let workspace_settings = std::fs::read(cwd.join(".agents/settings.json"))
        .ok()
        .map(|bytes| Sha256::digest(bytes).into());
    let scope = ProbeScope {
        command_modified: resolved.metadata().and_then(|file| file.modified()).ok(),
        command: resolved,
        settings,
        workspace_settings,
    };
    {
        let mut cache = EFFORT_CACHE.lock();
        cache.retain(|_, (created, _)| created.elapsed() < PROBE_TTL);
        if let Some((_, support)) = cache.get(&scope) {
            return Some(support.clone());
        }
    }
    let support = probe_effort(command, cwd, env)?;
    let mut cache = EFFORT_CACHE.lock();
    if cache.len() >= 32 {
        cache.clear();
    }
    cache.insert(scope, (Instant::now(), support.clone()));
    Some(support)
}

#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct AntigravityEffortSupport {
    pub adjustable: bool,
    pub current: Option<String>,
    #[serde(default)]
    pub available: Vec<String>,
}

impl AntigravityEffortSupport {
    pub fn resolve(&self, configured: AntigravityEffort) -> Option<&'static str> {
        let requested = cli_effort(configured)?;
        self.adjustable.then_some(())?;
        [requested, "medium"]
            .into_iter()
            .find(|level| self.available.iter().any(|available| available == level))
    }
}

pub fn parse_effort_probe(stdout: &[u8]) -> Option<AntigravityEffortSupport> {
    parse_probe(stdout, "effort")
}

fn probe_effort(
    command: &str,
    cwd: &Path,
    env: &HashMap<String, String>,
) -> Option<AntigravityEffortSupport> {
    let mut child = Command::new(command)
        .current_dir(cwd)
        .env_clear()
        .envs(crate::isolation::agent_parent_environment())
        .envs(env)
        .env("AGY_CLI_DISABLE_AUTO_UPDATE", "true")
        .env("BROWSER", "/usr/bin/true")
        .env("NO_BROWSER", "1")
        .args(["--output-format=json", "--print=/effort"])
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .spawn()
        .ok()?;
    // The local slash command returns one small JSON envelope. Bound CLI startup as well.
    let start = Instant::now();
    loop {
        match child.try_wait() {
            Ok(Some(status)) if status.success() => {
                return parse_effort_probe(&child.wait_with_output().ok()?.stdout);
            }
            Ok(Some(_)) => return None,
            Ok(None) if start.elapsed() < Duration::from_secs(8) => {
                thread::sleep(Duration::from_millis(20));
            }
            _ => {
                let _ = child.kill();
                let _ = child.wait();
                return None;
            }
        }
    }
}

pub fn model_probe_args(effort: Option<&str>) -> Vec<String> {
    let mut args = vec!["--output-format=json".into()];
    if let Some(effort) = effort {
        args.push(format!("--effort={effort}"));
    }
    args.push("--print=/model".into());
    args
}

#[derive(Debug, Deserialize, Serialize)]
pub struct EffectiveAntigravityModel {
    pub id: String,
    pub label: String,
    pub effort: Option<String>,
}

pub fn parse_model_probe(stdout: &[u8]) -> Option<EffectiveAntigravityModel> {
    parse_probe::<EffectiveAntigravityModel>(stdout, "model")
        .filter(|model| !model.id.trim().is_empty())
}

fn parse_probe<T: for<'de> Deserialize<'de>>(stdout: &[u8], expected_name: &str) -> Option<T> {
    #[derive(Deserialize)]
    struct ProbeCommand<T> {
        name: String,
        data: T,
    }

    #[derive(Deserialize)]
    struct ProbeResponse<T> {
        status: String,
        command: ProbeCommand<T>,
    }

    let result: ProbeResponse<T> = serde_json::from_slice(stdout).ok()?;
    (result.status == "SUCCESS" && result.command.name == expected_name)
        .then_some(result.command.data)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn passes_the_office_default_to_the_opencode_helper() {
        let mut args = Vec::new();
        let mut env = HashMap::new();
        apply_office_effort(
            "opencode",
            "opencode",
            &mut args,
            &mut env,
            Default::default(),
            false,
            Path::new("."),
        );
        assert!(args.is_empty());
        assert_eq!(env[EFFORT_ENV], "medium");
    }

    #[test]
    fn chooses_supported_effort_and_preserves_fixed_models() {
        let support = parse_effort_probe(br#"{"status":"SUCCESS","command":{"name":"effort","data":{"adjustable":true,"current":"high","available":["medium","high","xhigh"]}}}"#).unwrap();
        assert_eq!(support.resolve(AntigravityEffort::Medium), Some("medium"));
        assert_eq!(support.resolve(AntigravityEffort::Xhigh), Some("xhigh"));
        assert_eq!(support.resolve(AntigravityEffort::Max), Some("medium"));
        assert_eq!(support.resolve(AntigravityEffort::CliDefault), None);
        let fixed = parse_effort_probe(br#"{"status":"SUCCESS","command":{"name":"effort","data":{"adjustable":false,"available":[]}}}"#).unwrap();
        assert_eq!(fixed.resolve(AntigravityEffort::Medium), None);
    }

    #[cfg(unix)]
    #[test]
    fn repeated_launches_share_a_successful_capability_probe() {
        use std::os::unix::fs::PermissionsExt;
        let root = std::env::temp_dir().join(format!("agy-effort-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&root).unwrap();
        let exe = root.join("agy");
        let counter = root.join("calls");
        std::fs::write(&exe, r#"#!/bin/sh
printf x >> "$MD_FIXTURE_CALLS"
printf '%s\n' '{"status":"SUCCESS","command":{"name":"effort","data":{"adjustable":true,"current":"high","available":["medium","high"]}}}'
"#).unwrap();
        std::fs::set_permissions(&exe, std::fs::Permissions::from_mode(0o700)).unwrap();
        let mut env = HashMap::from([("MD_FIXTURE_CALLS".into(), counter.display().to_string())]);
        for _ in 0..2 {
            let mut args = Vec::new();
            assert_eq!(apply_office_effort("antigravity", exe.to_str().unwrap(), &mut args,
                &mut env, AntigravityEffort::Medium, false, &root), None);
            assert_eq!(args, ["--effort=medium"]);
        }
        assert_eq!(std::fs::read_to_string(counter).unwrap(), "x");
        std::fs::remove_dir_all(root).unwrap();
    }

    #[test]
    fn preserves_explicit_choices_and_cli_default() {
        for (original, model_selected, office_effort) in [
            (
                vec!["--model=gemini-4-hydrogen-high"],
                false,
                AntigravityEffort::Medium,
            ),
            (vec!["--effort", "high"], false, AntigravityEffort::Medium),
            (
                vec!["--agent", "reviewer"],
                false,
                AntigravityEffort::Medium,
            ),
            (
                vec!["--conversation=prior"],
                false,
                AntigravityEffort::Medium,
            ),
            (vec![], true, AntigravityEffort::Medium),
            (vec![], false, AntigravityEffort::CliDefault),
        ] {
            let mut args = original.iter().map(ToString::to_string).collect();
            let mut env = HashMap::from([(EFFORT_ENV.into(), "low".into())]);
            apply_office_effort(
                "agy",
                "agy",
                &mut args,
                &mut env,
                office_effort,
                model_selected,
                Path::new("."),
            );
            assert_eq!(args, original);
            assert_eq!(env[EFFORT_ENV], "low");
        }
    }

    #[test]
    fn reads_effective_model_from_actual_structured_command_shape() {
        let model = parse_model_probe(br#"{"status":"SUCCESS","command":{"name":"model","data":{"id":"gemini-4-hydrogen-medium","label":"Gemini 4 Hydrogen (Medium)","effort":"medium"}}}"#).unwrap();
        assert_eq!(model.effort.as_deref(), Some("medium"));
        assert!(
            parse_model_probe(br#"{"status":"ERROR","error":"invalid model selection"}"#).is_none()
        );
    }
}
