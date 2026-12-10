//! Launch defaults and the Antigravity CLI's read-only model command.

use md_core::{config::AntigravityEffort, domain::ProviderKind};
use serde::{Deserialize, Serialize};
use std::{
    collections::HashMap,
    path::Path,
    process::{Command, Stdio},
    thread,
    time::{Duration, Instant},
};

const EFFORT_ENV: &str = "MD_AGY_EFFORT";

fn cli_effort(effort: AntigravityEffort) -> Option<&'static str> {
    match effort {
        AntigravityEffort::CliDefault => None,
        AntigravityEffort::Low => Some("low"),
        AntigravityEffort::Medium => Some("medium"),
        AntigravityEffort::High => Some("high"),
        AntigravityEffort::Xhigh => Some("xhigh"),
        AntigravityEffort::Max => Some("max"),
    }
}

pub fn apply_office_effort(
    provider: &str,
    command: &str,
    args: &mut Vec<String>,
    env: &mut HashMap<String, String>,
    effort: AntigravityEffort,
    model_selected: bool,
    cwd: &Path,
) {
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
        return;
    }
    if effort_arg.is_some()
        && let Some(support) = probe_effort(command, cwd, env)
        && let Some(effort) = support.resolve(effort)
    {
        args.insert(0, format!("--effort={effort}"));
    }
}

#[derive(Debug, Deserialize, Serialize)]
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
            Ok(None) if start.elapsed() < Duration::from_secs(3) => {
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
