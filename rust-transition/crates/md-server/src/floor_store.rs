//! The original database stays in place. A durable owner binding lets switches
//! and restarts select separate SQLite and worker history files for other floors.
use sha2::{Digest, Sha256};
use std::{
    fs, io,
    path::{Path, PathBuf},
};

fn key(home: &Path) -> String {
    // Onboarding may bind a not-yet-created directory beneath an alias.
    let path = home
        .ancestors()
        .find_map(|ancestor| {
            let base = ancestor.canonicalize().ok()?;
            let suffix = home.strip_prefix(ancestor).ok()?;
            Some(if suffix.as_os_str().is_empty() {
                base
            } else {
                base.join(suffix)
            })
        })
        .unwrap_or_else(|| home.to_path_buf());
    format!("{:x}", Sha256::digest(path.as_os_str().as_encoded_bytes()))
}

pub(crate) fn directory(data: &Path, home: Option<&Path>) -> io::Result<PathBuf> {
    if let Some(home) = home {
        let resolved = home.canonicalize().unwrap_or_else(|_| home.to_path_buf());
        let state = data
            .canonicalize()
            .unwrap_or_else(|_| data.to_path_buf())
            .join("floor-state");
        if resolved.starts_with(&state) || home.starts_with(data.join("floor-state")) {
            return Err(io::Error::other(
                "workspace overlaps internal floor storage",
            ));
        }
    }
    let binding = data.join(".primary-floor");
    let id = home.map(key);
    let owner = match fs::read_to_string(&binding) {
        Ok(owner) if owner.len() == 64 && owner.bytes().all(|b| b.is_ascii_hexdigit()) => owner,
        Ok(_) => return Err(io::Error::other("invalid primary floor binding")),
        Err(e) if e.kind() == io::ErrorKind::NotFound => {
            if let Some(id) = &id {
                md_core::repo_fs::atomic_write_string(&binding, id)?;
            }
            return Ok(data.to_path_buf());
        }
        Err(e) => return Err(e),
    };
    if id.as_ref() == Some(&owner) {
        return Ok(data.to_path_buf());
    }
    let dir = data
        .join("floor-state")
        .join(id.as_deref().unwrap_or("unconfigured"));
    fs::create_dir_all(&dir)?;
    Ok(dir)
}

pub(crate) fn history(dir: &Path) -> Vec<serde_json::Value> {
    fs::read(dir.join("workers-history.json"))
        .ok()
        .and_then(|data| serde_json::from_slice(&data).ok())
        .unwrap_or_default()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn returning_to_a_floor_reopens_its_own_store() {
        let tmp = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "floor-db").unwrap();
        assert!(directory(&tmp.0, Some(&tmp.0.join("floor-state/a"))).is_err());
        let path = |name: &str| directory(&tmp.0, Some(&tmp.0.join(name))).unwrap();
        assert_eq!(path("a"), tmp.0);
        let b = path("b");
        assert_ne!(b, path("a"));
        assert_ne!(directory(&tmp.0, None).unwrap(), path("a"));
        assert_eq!(b, path("b"));
    }
}
