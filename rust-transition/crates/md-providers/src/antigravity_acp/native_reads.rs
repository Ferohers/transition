use md_core::repo_fs::{is_safe_id, open_nofollow_read};
use serde::Deserialize;
use serde_json::{Value, json};
use std::{
    collections::HashMap,
    fs::{self, OpenOptions},
    io::{self, Read, Write},
    path::{Path, PathBuf},
};

pub const NATIVE_READ_GUARD_ARG: &str = "--agy-acp-native-read-guard";
const MAX_HOOK_BYTES: u64 = 256 * 1024;
const DENY: &str = r#"{"decision":"deny","reason":"Office allows read_file only for the approved copies on this ticket."}"#;

pub struct AcpNativeReadScope {
    workspace: PathBuf,
    paths: Vec<PathBuf>,
}

impl AcpNativeReadScope {
    pub fn install(
        workspace: &Path,
        executable: &Path,
        paths: Vec<PathBuf>,
    ) -> Result<Self, md_core::CoreError> {
        let scope = Self {
            workspace: workspace.into(),
            paths,
        };
        let command = std::iter::once(executable)
            .chain([Path::new(NATIVE_READ_GUARD_ARG), workspace])
            .chain(scope.paths.iter().map(PathBuf::as_path))
            .map(|part| {
                let part = part.to_str().ok_or_else(|| {
                    md_core::CoreError::InvalidPath("Agy hook paths must be UTF-8".into())
                })?;
                Ok(format!("'{}'", part.replace('\'', "'\"'\"'")))
            })
            .collect::<Result<Vec<_>, md_core::CoreError>>()?
            .join(" ");
        super::install_tool_guard(workspace, &command)?;
        fs::create_dir(workspace.join(".agents/approved-reads"))?;
        Ok(scope)
    }

    pub fn paths(&self) -> &[PathBuf] {
        &self.paths
    }

    fn allowed_path(&self, arguments: &Value) -> Option<&Path> {
        let args = arguments.as_object()?;
        if args.len() != 1 {
            return None;
        }
        let path = args.get("Path")?.as_str()?;
        self.paths
            .iter()
            .find(|allowed| allowed.as_os_str() == path)
            .map(PathBuf::as_path)
    }

    fn receipt(&self, id: &str) -> PathBuf {
        self.workspace.join(".agents/approved-reads").join(id)
    }

    pub(super) fn observe_tool_update(
        &self,
        update: &Value,
        observed: &mut HashMap<String, PathBuf>,
    ) -> Option<bool> {
        let id = update["toolCallId"].as_str().filter(|id| is_safe_id(id))?;
        if update["kind"].as_str().is_some_and(|kind| kind != "read")
            || update["name"]
                .as_str()
                .is_some_and(|name| name != "read_file")
        {
            return None;
        }
        let path = if let Some(path) = observed.get(id) {
            if !update["rawInput"].is_null() && self.allowed_path(&update["rawInput"]) != Some(path)
            {
                return None;
            }
            path
        } else {
            if update["sessionUpdate"] != "tool_call" || update["kind"] != "read" {
                return None;
            }
            let approved = self.allowed_path(&update["rawInput"])?;
            observed
                .entry(id.to_owned())
                .or_insert_with(|| approved.to_path_buf())
        };
        if update["status"] != "completed" {
            return Some(false);
        }
        let mut proof = String::new();
        open_nofollow_read(&self.receipt(id))
            .ok()?
            .take(8192)
            .read_to_string(&mut proof)
            .ok()?;
        (path.as_os_str() == proof.as_str()).then_some(true)
    }
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct PreToolUse {
    hook_event_name: String,
    cwd: PathBuf,
    tool_call: ToolCall,
}

#[derive(Deserialize)]
struct ToolCall {
    id: String,
    name: String,
    args: Value,
}

/// Entrypoint used only by the per-ticket PreToolUse command.
pub fn run_native_read_guard(
    workspace: PathBuf,
    paths: Vec<PathBuf>,
    input: impl Read,
    mut output: impl Write,
) -> io::Result<()> {
    let scope = AcpNativeReadScope { workspace, paths };
    let mut payload = Vec::new();
    let allowed = input
        .take(MAX_HOOK_BYTES + 1)
        .read_to_end(&mut payload)
        .is_ok()
        && payload.len() <= MAX_HOOK_BYTES as usize
        && serde_json::from_slice::<PreToolUse>(&payload)
            .is_ok_and(|request| approve_read(&scope, &request).is_ok());
    if allowed {
        writeln!(output, "{}", json!({"decision":"allow"}))
    } else {
        writeln!(output, "{DENY}")
    }
}

fn approve_read(scope: &AcpNativeReadScope, request: &PreToolUse) -> io::Result<()> {
    let denied = io::ErrorKind::PermissionDenied;
    let call = &request.tool_call;
    if request.hook_event_name != "PreToolUse"
        || request.cwd != scope.workspace
        || call.name != "read_file"
        || !is_safe_id(&call.id)
    {
        return Err(denied.into());
    }
    let path = scope.allowed_path(&call.args).ok_or(denied)?;
    let canonical = path.canonicalize()?;
    if canonical != path || !path.starts_with(scope.workspace.join("project-files")) {
        return Err(denied.into());
    }
    let metadata = open_nofollow_read(path)
        .map_err(io::Error::other)?
        .metadata()?;
    if !metadata.permissions().readonly() {
        return Err(denied.into());
    }
    OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(scope.receipt(&call.id))?
        .write_all(path.as_os_str().as_encoded_bytes())
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;

    #[test]
    fn only_exact_reads_get_an_approval_that_matches_acp_completion() {
        let workspace =
            std::env::temp_dir().join(format!("office-agy-read-{}", uuid::Uuid::new_v4()));
        fs::create_dir_all(workspace.join("project-files")).unwrap();
        let workspace = workspace.canonicalize().unwrap();
        let approved = workspace.join("project-files/approved.txt");
        let excluded = workspace.join("project-files/excluded.txt");
        fs::write(&approved, "selected").unwrap();
        fs::write(&excluded, "excluded").unwrap();
        let scope = AcpNativeReadScope::install(
            &workspace,
            Path::new("/bin/false"),
            vec![approved.clone()],
        )
        .unwrap();
        let hook = |id: &str, name: &str, args: Value| {
            let input = json!({"hookEventName":"PreToolUse", "cwd":workspace,
                "toolCall":{"id":id,"name":name,"args":args}})
            .to_string();
            let mut decision = Vec::new();
            run_native_read_guard(
                workspace.clone(),
                vec![approved.clone()],
                input.as_bytes(),
                &mut decision,
            )
            .unwrap();
            serde_json::from_slice::<Value>(&decision).unwrap()["decision"].clone()
        };
        let read = json!({"Path":approved});
        assert_eq!(hook("call-1", "read_file", read.clone()), "deny");
        let mut permissions = fs::metadata(&approved).unwrap().permissions();
        permissions.set_readonly(true);
        fs::set_permissions(&approved, permissions).unwrap();
        assert_eq!(hook("call-1", "write_file", read.clone()), "deny");
        assert_eq!(
            hook("call-1", "read_file", json!({"Path":excluded})),
            "deny"
        );
        assert_eq!(
            hook(
                "call-1",
                "read_file",
                json!({"Path":approved,"OtherPath":excluded})
            ),
            "deny"
        );
        assert_eq!(hook("../call-1", "read_file", read.clone()), "deny");
        let initiated = json!({"sessionUpdate":"tool_call", "toolCallId":"call-1", "kind":"read", "rawInput":read});
        let completed = json!({"sessionUpdate":"tool_call_update", "toolCallId":"call-1", "status":"completed"});
        let mut observed = HashMap::new();
        assert_eq!(
            scope.observe_tool_update(&initiated, &mut observed),
            Some(false)
        );
        assert_eq!(scope.observe_tool_update(&completed, &mut observed), None);
        assert_eq!(hook("call-1", "read_file", read.clone()), "allow");
        assert_eq!(
            scope.observe_tool_update(&completed, &mut observed),
            Some(true)
        );
        assert_eq!(
            scope.observe_tool_update(&completed, &mut HashMap::new()),
            None
        );
        let swapped = json!({"sessionUpdate":"tool_call_update", "toolCallId":"call-1", "status":"completed", "rawInput":{"Path":excluded}});
        assert_eq!(scope.observe_tool_update(&swapped, &mut observed), None);
        assert_eq!(hook("call-1", "read_file", read), "deny");
        fs::remove_dir_all(workspace).unwrap();
    }
}
