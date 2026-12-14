use sha2::{Digest, Sha256};
use std::{
    collections::BTreeMap,
    fs::{self, Metadata},
    io::{self, Error, ErrorKind, Read},
    path::{Path, PathBuf},
};

const MAX_SKILL_BYTES: u64 = 10 * 1024 * 1024;

// Both inventory fingerprints and authoritative revisions use the same tree
// rules so a warm read cannot accept unsupported entries that hashing rejects.
fn walk_skill(
    root: &Path,
    visit: &mut impl FnMut(&Path, &str, &Metadata) -> io::Result<()>,
) -> io::Result<()> {
    fn walk(
        path: &Path,
        relative: &Path,
        entries: &mut usize,
        visit: &mut impl FnMut(&Path, &str, &Metadata) -> io::Result<()>,
    ) -> io::Result<()> {
        let metadata = fs::symlink_metadata(path)?;
        *entries += 1;
        if *entries > 500 || relative.components().count() > 32 {
            return Err(Error::new(
                ErrorKind::InvalidData,
                "Skill exceeds tree limits.",
            ));
        }
        let name = relative.to_str().ok_or_else(|| {
            Error::new(ErrorKind::InvalidData, "Skill contains a non-UTF-8 path.")
        })?;
        if !metadata.is_dir() && !metadata.is_file() {
            return Err(Error::new(
                ErrorKind::InvalidData,
                "Skill contains a symlink or unsupported file.",
            ));
        }

        visit(path, name, &metadata)?;
        if metadata.is_dir() {
            let mut children = fs::read_dir(path)?.collect::<Result<Vec<_>, _>>()?;
            children.sort_by_key(|entry| entry.file_name());
            for entry in children {
                let name = entry.file_name();
                if name != ".DS_Store" {
                    walk(&entry.path(), &relative.join(name), entries, visit)?;
                }
            }
        }
        Ok(())
    }

    walk(root, Path::new(""), &mut 0, visit)
}

// Keep the stable content digest for install checks and staged copies.
pub(crate) fn skill_revision(src: &Path, destination: Option<&Path>) -> io::Result<String> {
    let mut hash = Sha256::new();
    let mut bytes = 0;
    walk_skill(src, &mut |path, name, metadata| {
        hash.update((name.len() as u64).to_le_bytes());
        hash.update(name.as_bytes());
        let target = destination.map(|dst| {
            if name.is_empty() {
                dst.to_path_buf()
            } else {
                dst.join(name)
            }
        });
        if metadata.is_dir() {
            hash.update(b"d");
            if let Some(dst) = target {
                fs::create_dir(dst)?;
            }
        } else {
            let remaining = MAX_SKILL_BYTES - bytes;
            let mut data = Vec::new();
            fs::File::open(path)?
                .take(remaining + 1)
                .read_to_end(&mut data)?;
            if data.len() as u64 > remaining {
                return Err(Error::new(
                    ErrorKind::InvalidData,
                    "Skill exceeds size limit.",
                ));
            }
            bytes += data.len() as u64;
            hash.update(b"f");
            hash.update((data.len() as u64).to_le_bytes());
            hash.update(&data);
            if let Some(dst) = target {
                fs::write(&dst, data)?;
                fs::set_permissions(dst, metadata.permissions())?;
            }
        }
        Ok(())
    })?;
    Ok(format!("{:x}", hash.finalize()))
}

#[derive(PartialEq, Eq)]
struct TreeEntry {
    path: PathBuf,
    device: u64,
    inode: u64,
    mode: u32,
    size: u64,
    modified: (i64, i64),
    changed: (i64, i64),
}

#[cfg(unix)]
fn tree_snapshot(root: &Path) -> Option<Vec<TreeEntry>> {
    use std::os::unix::fs::MetadataExt;

    let mut tree = Vec::new();
    walk_skill(root, &mut |_, relative, metadata| {
        tree.push(TreeEntry {
            path: PathBuf::from(relative),
            device: metadata.dev(),
            inode: metadata.ino(),
            mode: metadata.mode(),
            size: metadata.size(),
            modified: (metadata.mtime(), metadata.mtime_nsec()),
            changed: (metadata.ctime(), metadata.ctime_nsec()),
        });
        Ok(())
    })
    .ok()?;
    Some(tree)
}

#[cfg(not(unix))]
fn tree_snapshot(_root: &Path) -> Option<Vec<TreeEntry>> {
    None
}

struct CachedSkill {
    tree: Vec<TreeEntry>,
    revision: String,
}

pub(super) struct InventoryRevisions(BTreeMap<PathBuf, CachedSkill>);

impl InventoryRevisions {
    pub(super) const fn new() -> Self {
        Self(BTreeMap::new())
    }

    pub(super) fn scan<T>(&mut self, read: impl FnOnce(&mut InventoryScan<'_>) -> T) -> T {
        let mut scan = InventoryScan {
            previous: &mut self.0,
            current: BTreeMap::new(),
        };
        let result = read(&mut scan);
        // Drop entries for skills that disappeared from this inventory.
        self.0 = scan.current;
        result
    }
}

pub(super) struct InventoryScan<'a> {
    previous: &'a mut BTreeMap<PathBuf, CachedSkill>,
    current: BTreeMap<PathBuf, CachedSkill>,
}

impl InventoryScan<'_> {
    pub(super) fn revision(&mut self, path: &Path) -> Option<String> {
        let before = tree_snapshot(path);
        if let Some(cached) = self.previous.remove(path)
            && before.as_ref() == Some(&cached.tree)
        {
            let revision = cached.revision.clone();
            self.current.insert(path.to_path_buf(), cached);
            return Some(revision);
        }

        let revision = skill_revision(path, None).ok()?;
        // A concurrent edit or transient I/O error must not populate the cache.
        if let Some(tree) = before
            && tree_snapshot(path).as_ref() == Some(&tree)
        {
            self.current.insert(
                path.to_path_buf(),
                CachedSkill {
                    tree,
                    revision: revision.clone(),
                },
            );
        }
        Some(revision)
    }
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::{fs::FileTimes, os::unix::fs::symlink, time::Duration};

    #[test]
    fn inventory_detects_same_size_nested_edits_with_restored_mtime() {
        let root = std::env::temp_dir().join(format!("office-revision-{}", uuid::Uuid::new_v4()));
        fs::create_dir_all(root.join("references")).unwrap();
        let reference = root.join("references/example.md");
        fs::write(&reference, "before").unwrap();
        let modified = fs::metadata(&reference).unwrap().modified().unwrap();
        let mut inventory = InventoryRevisions::new();
        let first = inventory.scan(|scan| scan.revision(&root)).unwrap();
        assert_eq!(
            inventory.scan(|scan| scan.revision(&root)),
            Some(first.clone())
        );

        // Give the filesystem change timestamp a different tick even if its
        // resolution is coarser than the time between adjacent writes.
        std::thread::sleep(Duration::from_millis(20));
        fs::write(&reference, "edited").unwrap();
        fs::File::options()
            .write(true)
            .open(&reference)
            .unwrap()
            .set_times(FileTimes::new().set_modified(modified))
            .unwrap();

        let actual = skill_revision(&root, None).unwrap();
        assert_ne!(first, actual);
        assert_eq!(inventory.scan(|scan| scan.revision(&root)), Some(actual));
        fs::remove_dir_all(root).unwrap();
    }

    #[test]
    fn inventory_rejects_unsupported_entries_and_recovers_when_removed() {
        let root = std::env::temp_dir().join(format!("office-revision-{}", uuid::Uuid::new_v4()));
        fs::create_dir(&root).unwrap();
        fs::write(root.join("SKILL.md"), "fixture").unwrap();
        let mut inventory = InventoryRevisions::new();
        let clean = inventory.scan(|scan| scan.revision(&root)).unwrap();

        let link = root.join("link.md");
        symlink("SKILL.md", &link).unwrap();
        assert_eq!(inventory.scan(|scan| scan.revision(&root)), None);

        fs::remove_file(link).unwrap();
        assert_eq!(inventory.scan(|scan| scan.revision(&root)), Some(clean));
        inventory.scan(|_| ());
        assert!(inventory.0.is_empty());
        fs::remove_dir_all(root).unwrap();
    }
}
