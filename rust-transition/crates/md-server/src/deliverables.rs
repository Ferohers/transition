//! Bounded, local format checks. Semantic review remains a separate decision.
use super::*;
use std::io::Read;

pub(crate) fn record(at: u64, by: &str, count: usize, waived: bool) -> Value {
    let result = if waived {
        "waived"
    } else if count == 0 {
        "none"
    } else {
        "verified"
    };
    json!({"at": at, "by": by, "count": count, "result": result})
}

/// Legacy Office-relative outputs have no project read grant. Keep those and
/// unknown formats at the existing regular, nonempty file check.
pub(super) fn valid(path: &FsPath, root: Option<&FsPath>) -> bool {
    let Ok(meta) = path.symlink_metadata() else {
        return false;
    };
    if !meta.is_file() || meta.len() == 0 {
        return false;
    }
    let Some(root) = root.filter(|r| r.is_absolute()) else {
        return true;
    };
    let Ok(rel) = path.strip_prefix(root) else {
        return true;
    };
    let ext = path
        .extension()
        .and_then(|s| s.to_str())
        .unwrap_or_default()
        .to_ascii_lowercase();
    const TEXT_LIMIT: u64 = 1024 * 1024;
    let limit = match ext.as_str() {
        "md" | "txt" | "csv" | "json" if meta.len() <= TEXT_LIMIT => TEXT_LIMIT + 1,
        "png" | "jpg" | "jpeg" | "pdf" | "webp" => 32,
        _ => return true,
    };
    let Some(resolved) = root
        .to_str()
        .zip(rel.to_str())
        .and_then(|(root, rel)| md_core::repo_fs::safe_resolve(root, rel))
    else {
        return false;
    };
    let Ok(file) = md_core::repo_fs::open_nofollow_read(&resolved) else {
        return false;
    };
    let mut bytes = Vec::new();
    if file.take(limit).read_to_end(&mut bytes).is_err() {
        return false;
    }
    match ext.as_str() {
        "png" => {
            bytes.starts_with(b"\x89PNG\r\n\x1a\n\0\0\0\rIHDR")
                && bytes.len() >= 24
                && bytes[16..20] != [0; 4]
                && bytes[20..24] != [0; 4]
        }
        "jpg" | "jpeg" => bytes.starts_with(b"\xff\xd8\xff") && bytes.len() > 3,
        "webp" => bytes.starts_with(b"RIFF") && bytes.get(8..12) == Some(b"WEBP"),
        "pdf" => bytes.starts_with(b"%PDF-") && bytes.len() >= 8,
        _ if bytes.len() as u64 > TEXT_LIMIT => false,
        "json" => serde_json::from_slice::<Value>(&bytes).is_ok(),
        _ => std::str::from_utf8(&bytes).is_ok_and(|text| {
            !text.trim_start_matches('\u{feff}').trim().is_empty() && !text.contains('\0')
        }),
    }
}

#[cfg(test)]
pub(super) const PNG_HEADER: &[u8] = b"\x89PNG\r\n\x1a\n\0\0\0\rIHDR\0\0\0\x01\0\0\0\x01";

#[test]
fn rejects_mislabeled_media_and_invalid_json() {
    let dir = std::env::temp_dir().join(uuid::Uuid::new_v4().to_string());
    std::fs::create_dir(&dir).unwrap();
    for (name, valid_bytes) in [
        ("x.png", PNG_HEADER),
        ("x.JPG", b"\xff\xd8\xff\xe0"),
        ("x.pdf", b"%PDF-1.4"),
        ("x.webp", b"RIFF0000WEBP"),
        ("x.json", b"{\"a\":1}"),
    ] {
        let path = dir.join(name);
        std::fs::write(&path, b"not the requested format").unwrap();
        assert!(!valid(&path, Some(&dir)), "{name}");
        std::fs::write(&path, valid_bytes).unwrap();
        assert!(valid(&path, Some(&dir)), "{name}");
    }
    std::fs::remove_dir_all(dir).unwrap();
}
