//! Launch defaults and the Antigravity CLI's read-only model command.

use md_core::{config::AntigravityEffort, domain::ProviderKind};
use serde::{Deserialize, Serialize};
use std::{collections::HashMap, path::Path};

const EFFORT_ENV: &str = "MD_AGY_EFFORT";

fn cli_effort(effort: AntigravityEffort) -> Option<&'static str> {
    match effort {
        AntigravityEffort::CliDefault => None,
        AntigravityEffort::Low => Some("low"),
        AntigravityEffort::Medium => Some("medium"),
        AntigravityEffort::High => Some("high"),
    }
}

pub fn apply_office_effort(
    provider: &str,
    command: &str,
    args: &mut Vec<String>,
    env: &mut HashMap<String, String>,
    effort: AntigravityEffort,
    model_selected: bool,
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
                        | "--effort"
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
    if let Some(effort) = effort_arg {
        args.insert(0, format!("--effort={effort}"));
    }
}

pub fn model_probe_args(effort: AntigravityEffort) -> Vec<String> {
    let mut args = vec!["--output-format=json".into()];
    if let Some(effort) = cli_effort(effort) {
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
    #[derive(Deserialize)]
    struct ModelCommand {
        name: String,
        data: EffectiveAntigravityModel,
    }

    #[derive(Deserialize)]
    struct ModelResponse {
        status: String,
        command: ModelCommand,
    }

    let result: ModelResponse = serde_json::from_slice(stdout).ok()?;
    (result.status == "SUCCESS"
        && result.command.name == "model"
        && !result.command.data.id.trim().is_empty())
    .then_some(result.command.data)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn applies_medium_to_unpinned_launches_and_the_opencode_helper() {
        let mut args = vec!["--print=example".into()];
        let mut env = HashMap::new();
        apply_office_effort(
            "antigravity",
            "/usr/bin/agy",
            &mut args,
            &mut env,
            Default::default(),
            false,
        );
        assert_eq!(args, ["--effort=medium", "--print=example"]);
        args.clear();
        apply_office_effort(
            "opencode",
            "opencode",
            &mut args,
            &mut env,
            Default::default(),
            false,
        );
        assert!(args.is_empty());
        assert_eq!(env[EFFORT_ENV], "medium");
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
