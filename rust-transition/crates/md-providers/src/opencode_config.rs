//! Provider settings shared between OpenCode's user and Office agent configurations.

use serde_json::{Map, Value};
use std::fs;
use std::io;
use std::path::{Path, PathBuf};
use std::sync::LazyLock;

static FILE_REFERENCE: LazyLock<regex::Regex> =
    LazyLock::new(|| regex::Regex::new(r"\{file:([^}]+)\}").expect("valid file reference regex"));

pub fn user_config_dir(home: Option<&Path>, xdg_config_home: Option<&Path>) -> Option<PathBuf> {
    let base = xdg_config_home
        .filter(|path| !path.as_os_str().is_empty())
        .map(Path::to_path_buf)
        .or_else(|| home.map(|home| home.join(".config")))?;
    Some(base.join("opencode"))
}

/// Replicate model configuration in an Office-managed XDG directory before launch.
/// OpenCode still applies workspace configuration on top of these settings.
/// Preserves agent-local keys (such as `mcp.servers` added via `opencode mcp add`)
/// already present in `destination/opencode.json`.
pub fn install_user_model_config(source: &Path, destination: &Path) -> io::Result<()> {
    if source == destination {
        return Ok(());
    }
    let model_config = read_user_model_config(source)?;
    let dest_file = destination.join("opencode.json");
    if model_config.is_empty() && !dest_file.exists() {
        return Ok(());
    }
    let mut merged = match fs::read_to_string(&dest_file) {
        Ok(raw) => json5::from_str::<Map<String, Value>>(&raw).unwrap_or_default(),
        Err(_) => Map::new(),
    };
    for key in ["providers", "model", "small_model"] {
        merged.remove(key);
    }
    for (key, value) in model_config {
        merged.insert(key, value);
    }
    fs::create_dir_all(destination)?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        fs::set_permissions(destination, fs::Permissions::from_mode(0o700))?;
    }
    let json = serde_json::to_string(&merged)?;
    md_core::repo_fs::atomic_write_string(&dest_file, &json)
}

pub fn read_user_model_config(source: &Path) -> io::Result<Map<String, Value>> {
    let mut result = Map::new();
    for name in ["opencode.json", "opencode.jsonc"] {
        let raw = match fs::read_to_string(source.join(name)) {
            Ok(raw) => raw,
            Err(error) if error.kind() == io::ErrorKind::NotFound => continue,
            Err(error) => return Err(error),
        };
        let config: Map<String, Value> = json5::from_str(&raw).map_err(|_| {
            io::Error::new(
                io::ErrorKind::InvalidData,
                format!("Invalid OpenCode {name}"),
            )
        })?;
        for (key, mut value) in config {
            if !matches!(key.as_str(), "providers" | "model" | "small_model") {
                continue;
            }
            resolve_file_references(&mut value, source);
            merge(result.entry(key).or_insert(Value::Null), value);
        }
    }
    Ok(result)
}

fn resolve_file_references(value: &mut Value, source: &Path) {
    match value {
        Value::String(text) => {
            let resolved = FILE_REFERENCE.replace_all(text, |captures: &regex::Captures<'_>| {
                let path = &captures[1];
                if path.starts_with("~/") || Path::new(path).is_absolute() {
                    captures[0].to_string()
                } else {
                    format!("{{file:{}}}", source.join(path).display())
                }
            });
            if let std::borrow::Cow::Owned(resolved) = resolved {
                *text = resolved;
            }
        }
        Value::Array(items) => {
            for item in items {
                resolve_file_references(item, source);
            }
        }
        Value::Object(fields) => {
            for item in fields.values_mut() {
                resolve_file_references(item, source);
            }
        }
        _ => {}
    }
}

fn merge(target: &mut Value, update: Value) {
    match (target, update) {
        (Value::Object(target), Value::Object(update)) => {
            for (key, value) in update {
                merge(target.entry(key).or_insert(Value::Null), value);
            }
        }
        (target, update) => *target = update,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn install_user_model_config_preserves_agent_local_mcp_servers() {
        let base = std::env::temp_dir().join(format!(
            "md-oc-cfg-test-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let src = base.join("src");
        let dst = base.join("dst");
        fs::create_dir_all(&src).unwrap();
        fs::create_dir_all(&dst).unwrap();

        fs::write(
            src.join("opencode.json"),
            serde_json::to_string_pretty(&json!({
                "providers": { "free-mimo": { "name": "free-mimo" } },
                "model": "free-mimo/mimo-v2.6-flash:free",
                "mcp": { "servers": { "global-only": { "type": "remote", "url": "https://global.example/mcp" } } }
            }))
            .unwrap(),
        )
        .unwrap();

        fs::write(
            dst.join("opencode.json"),
            serde_json::to_string_pretty(&json!({
                "providers": { "old": { "name": "old" } },
                "mcp": {
                    "servers": {
                        "canva": { "type": "remote", "url": "https://mcp.canva.com/mcp" }
                    }
                }
            }))
            .unwrap(),
        )
        .unwrap();

        install_user_model_config(&src, &dst).unwrap();

        let written: Value =
            serde_json::from_str(&fs::read_to_string(dst.join("opencode.json")).unwrap()).unwrap();
        assert_eq!(written["model"], "free-mimo/mimo-v2.6-flash:free");
        assert!(written["providers"].get("free-mimo").is_some());
        assert!(written["providers"].get("old").is_none());
        assert_eq!(
            written["mcp"]["servers"]["canva"]["url"],
            "https://mcp.canva.com/mcp"
        );
        assert!(written["mcp"]["servers"].get("global-only").is_none());

        let _ = fs::remove_dir_all(&base);
    }
}
