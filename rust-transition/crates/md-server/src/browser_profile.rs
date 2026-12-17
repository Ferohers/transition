//! One native Firefox profile per existing Office browser session. The
//! driver owns its temporary launch directory and the Firefox process.
use super::*;
use std::ffi::OsString;

const LAUNCH: &str = "MD_OFFICE_FIREFOX_EXEC";
const PROFILE: &str = "firefox-profile";
const SHORT_CLOSE: &str = ".office-short-close";

// Firefox can count a deliberate driver shutdown during early startup
// as a crash. A headless driver cannot answer its recovery dialog.
pub(super) fn note_driver_close(session: &Path) -> Result<()> {
    let profile = session.join(PROFILE);
    if exists(session) && profile.join(".startup-incomplete").is_file() {
        fs::File::create_new(profile.join(SHORT_CLOSE))?;
    }
    Ok(())
}

fn take_short_close(profile: &Path) -> io::Result<bool> {
    match fs::remove_file(profile.join(SHORT_CLOSE)) {
        Ok(()) => Ok(profile.join(".startup-incomplete").is_file()),
        Err(e) if e.kind() == io::ErrorKind::NotFound => Ok(false),
        Err(e) => Err(e),
    }
}

// Private CLI sessions can span processes. Keep close, cold-start and
// maintenance from rewriting one profile concurrently. The operator lock
// still owns shared commands and the handoff between users.
pub(crate) fn lock(session: &Path) -> Result<fs::File> {
    ensure!(
        fs::symlink_metadata(session)?.is_dir(),
        "Invalid browser home"
    );
    let directory = fs::File::open(session)?;
    directory.try_lock().map_err(|_| {
        anyhow::anyhow!("Browser profile busy. Retry when the current operation finishes.")
    })?;
    Ok(directory)
}

pub(super) fn configure(command: &mut Command, firefox: &Path) -> Result<()> {
    command
        .env(LAUNCH, firefox)
        .arg("--executable-path")
        .arg(env::current_exe()?);
    Ok(())
}

// Only the driver's Firefox child takes this path. Replace the driver's
// temporary -profile argument, preserving its per-launch BiDi settings.
// Exec in place so the driver's shutdown and process tracking still work.
pub fn launch_if_requested() -> Result<()> {
    let Some(firefox) = env::var_os(LAUNCH) else {
        return Ok(());
    };
    let session = PathBuf::from(env::var_os("HOME").context("Missing browser home")?);
    ensure!(
        session.is_absolute() && Path::new(&firefox).is_absolute(),
        "Invalid browser paths"
    );
    private_dir(&session)?;
    let mut args: Vec<_> = env::args_os().skip(1).collect();
    let profile = session.join(PROFILE);
    let prefs = redirect(&mut args, &profile)?;
    private_dir(&profile)?;
    let tmp = crate::routes_backup::ScratchDir::new(&profile, "launch")?;
    let file = tmp.0.join("user.js");
    let mut out = fs::OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(&file)?;
    out.write_all(&prefs)?;
    // Consume once, before exec. A later unexpected exit retains normal
    // Firefox crash detection. Never edit prefs.js or remove Firefox locks.
    if take_short_close(&profile)? {
        out.write_all(b"\nuser_pref(\"toolkit.startup.recent_crashes\", 0);\n")?;
    }
    // Never navigate to last session's tabs before the new owner opens a URL.
    out.write_all(b"\nuser_pref(\"browser.sessionstore.resume_from_crash\", false);\nuser_pref(\"browser.startup.page\", 0);\nuser_pref(\"signon.rememberSignons\", false);\n")?;
    drop(out);
    fs::rename(file, profile.join("user.js"))?;
    drop(tmp);
    #[cfg(unix)]
    {
        use std::os::unix::process::CommandExt;
        Err(std::process::Command::new(firefox)
            .args(args)
            .env_remove(LAUNCH)
            .exec()
            .into())
    }
    #[cfg(not(unix))]
    bail!("Managed Firefox requires Unix")
}

fn redirect(args: &mut [OsString], profile: &Path) -> Result<Vec<u8>> {
    let mut flags = args.iter().enumerate().filter(|(_, a)| {
        let arg = a.to_string_lossy().to_ascii_lowercase();
        matches!(arg.as_str(), "-profile" | "--profile" | "-p")
            || arg.starts_with("--profile=")
            || arg.starts_with("-profile=")
    });
    let (i, flag) = flags.next().context("Missing driver profile")?;
    ensure!(
        flag == "-profile" && flags.next().is_none(),
        "Unexpected driver profile"
    );
    let arg = args.get_mut(i + 1).context("Missing profile directory")?;
    let source = Path::new(arg);
    ensure!(
        source.is_absolute()
            && source
                .file_name()
                .and_then(|n| n.to_str())
                .is_some_and(|n| n.starts_with("agent-browser-firefox-")),
        "Unexpected Firefox launcher"
    );
    ensure!(
        fs::symlink_metadata(source)?.is_dir(),
        "Missing launch directory"
    );
    private_dir(source)?;
    let path = source.join("user.js");
    ensure!(
        fs::symlink_metadata(&path)?.is_file() && fs::metadata(&path)?.len() <= 65536,
        "Invalid launch settings"
    );
    let prefs = fs::read(path)?;
    *arg = profile.as_os_str().into();
    Ok(prefs)
}

pub(crate) fn exists(session: &Path) -> bool {
    let path = session.join(PROFILE);
    fs::symlink_metadata(&path).is_ok_and(|m| m.is_dir())
        && fs::symlink_metadata(path.join("user.js")).is_ok_and(|m| m.is_file())
}

// Read only while the Office profile lock is held, before launching Firefox.
// The driver flattens originAttributes when it exports cookies.
pub(super) fn cookie_reader(session: &Path) -> Result<Option<rusqlite::Connection>> {
    let file = session.join(PROFILE).join("cookies.sqlite");
    if !file.try_exists()? {
        return Ok(None);
    }
    ensure!(
        exists(session) && fs::symlink_metadata(&file)?.is_file(),
        "Invalid cookie storage"
    );
    Ok(Some(rusqlite::Connection::open_with_flags(
        file,
        rusqlite::OpenFlags::SQLITE_OPEN_READ_ONLY,
    )?))
}

pub(super) fn expired(session: &Path, checkpoint: &Path, days: u32) -> Result<bool> {
    if days == 0 {
        return Ok(false);
    }
    let path = if checkpoint.try_exists()? {
        checkpoint.to_owned()
    } else {
        session.join(PROFILE).join("user.js")
    };
    Ok(path.try_exists()?
        && fs::metadata(path)?
            .modified()?
            .elapsed()
            .is_ok_and(|age| age.as_secs() >= 86400 * u64::from(days)))
}

pub(crate) fn clear(session: &Path, scope: &str, domain: Option<&str>) -> Result<()> {
    let profile = session.join(PROFILE);
    if !profile.try_exists()? {
        return Ok(());
    }
    private_dir(&profile)?;
    if scope == "all" {
        fs::remove_dir_all(profile)?;
        return Ok(());
    }
    if matches!(scope, "cookies" | "domain") {
        let path = profile.join("cookies.sqlite");
        if path.try_exists()? {
            ensure!(
                fs::symlink_metadata(&path)?.is_file(),
                "Invalid cookie storage"
            );
            let db = rusqlite::Connection::open_with_flags(
                path,
                rusqlite::OpenFlags::SQLITE_OPEN_READ_WRITE,
            )?;
            if let Some(host) = domain {
                ensure!(!host.is_empty(), "Missing site");
                // Match the checkpoint's exact, parent and subdomain rules.
                // No cookie names or values leave the database.
                db.execute(
                    "DELETE FROM moz_cookies
                     WHERE lower(ltrim(host,'.')) = ?1
                        OR substr(lower(host),-length(?1)-1) = '.' || ?1
                        OR substr(?1,-length(ltrim(host,'.'))-1) = '.' || lower(ltrim(host,'.'))",
                    [host],
                )?;
            } else {
                db.execute("DELETE FROM moz_cookies", [])?;
            }
        }
    }
    if matches!(scope, "storage" | "domain") {
        let storage = profile.join("storage");
        if storage.try_exists()? {
            ensure!(
                fs::symlink_metadata(&storage)?.is_dir(),
                "Invalid site storage"
            );
            for repo in ["default", "temporary", "permanent"] {
                let root = storage.join(repo);
                if !root.try_exists()? {
                    continue;
                }
                ensure!(
                    fs::symlink_metadata(&root)?.is_dir(),
                    "Invalid site storage"
                );
                for dir in fs::read_dir(root)? {
                    let dir = dir?;
                    if !dir.file_type()?.is_dir() {
                        continue;
                    }
                    let name = dir.file_name();
                    let Some(host) = origin_host(&name.to_string_lossy()).map(str::to_owned) else {
                        continue;
                    };
                    if domain
                        .is_none_or(|target| crate::browser_manage::domain_matches(&host, target))
                    {
                        fs::remove_dir_all(dir.path())?;
                    }
                }
            }
        }
    }
    if matches!(scope, "history" | "storage" | "domain" | "cookies") {
        // Never let a cached tab or sessionstore resurrect cleared site data.
        for name in [
            "sessionstore-backups",
            "sessionstore.jsonlz4",
            "cache2",
            "startupCache",
        ] {
            remove(&profile.join(name))?;
        }
    }
    if scope == "history" {
        for name in ["places.sqlite", "favicons.sqlite", "formhistory.sqlite"] {
            for suffix in ["", "-wal", "-shm"] {
                remove(&profile.join(format!("{name}{suffix}")))?;
            }
        }
        for name in ["crashes", "minidumps", "thumbnails"] {
            remove(&profile.join(name))?;
        }
    }
    Ok(())
}

fn remove(path: &Path) -> Result<()> {
    match fs::symlink_metadata(path) {
        Ok(m) if m.is_dir() => fs::remove_dir_all(path)?,
        Ok(_) => fs::remove_file(path)?,
        Err(e) if e.kind() == io::ErrorKind::NotFound => {}
        Err(e) => return Err(e.into()),
    }
    Ok(())
}
fn origin_host(name: &str) -> Option<&str> {
    let origin = name
        .strip_prefix("https+++")
        .or_else(|| name.strip_prefix("http+++"))?;
    origin.split(['+', '^']).next().filter(|s| !s.is_empty())
}

pub(crate) fn sites(session: &Path) -> Vec<String> {
    let storage = session.join(PROFILE).join("storage");
    let root = storage.join("default");
    if ![storage, root.clone()]
        .iter()
        .all(|p| fs::symlink_metadata(p).is_ok_and(|m| m.is_dir()))
    {
        return Vec::new();
    }
    let Ok(entries) = fs::read_dir(root) else {
        return Vec::new();
    };
    entries
        .flatten()
        .filter(|entry| entry.file_type().is_ok_and(|t| t.is_dir()))
        .filter_map(|entry| origin_host(&entry.file_name().to_string_lossy()).map(str::to_owned))
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::routes_backup::ScratchDir;

    #[test]
    fn browser_short_close_only_covers_one_confirmed_driver_shutdown() {
        let home = ScratchDir::new(&env::temp_dir(), "short-close").unwrap();
        let dir = home.0.join(PROFILE);
        private_dir(&dir).unwrap();
        fs::write(dir.join("user.js"), "").unwrap();
        note_driver_close(&home.0).unwrap();
        fs::write(dir.join(".startup-incomplete"), "").unwrap();
        assert!(!take_short_close(&dir).unwrap());
        note_driver_close(&home.0).unwrap();
        assert!(take_short_close(&dir).unwrap());
        assert!(!take_short_close(&dir).unwrap());
        assert!(dir.join(".startup-incomplete").is_file());
    }

    #[test]
    fn browser_launcher_accepts_only_one_private_driver_profile() {
        let tmp = ScratchDir::new(&env::temp_dir(), "agent-browser-firefox").unwrap();
        let native = tmp.0.join("native");
        let source = tmp.0.join("agent-browser-firefox-test");
        private_dir(&source).unwrap();
        let settings = source.join("user.js");
        fs::write(&settings, b"fixture").unwrap();
        let args = vec![
            "--headless".into(),
            "-profile".into(),
            source.into_os_string(),
            "about:blank".into(),
        ];
        let mut valid = args.clone();
        assert_eq!(redirect(&mut valid, &native).unwrap(), b"fixture");
        assert_eq!(valid[2], native.as_os_str());
        assert_eq!(valid[3], "about:blank");
        let mut invalid = args.clone();
        invalid.push("--profile=/other".into());
        assert!(redirect(&mut invalid, &native).is_err());
        assert!(redirect(&mut [], &native).is_err());
        #[cfg(unix)]
        {
            fs::remove_file(&settings).unwrap();
            std::os::unix::fs::symlink(tmp.0.join("settings"), &settings).unwrap();
            assert!(redirect(&mut args.clone(), &native).is_err());
        }
    }

    #[test]
    fn browser_domain_clear_preserves_unrelated_native_data_and_history_clear_keeps_logins() {
        let tmp = ScratchDir::new(&env::temp_dir(), "browser-clear").unwrap();
        let profile = tmp.0.join(PROFILE);
        private_dir(&profile).unwrap();
        let db = profile.join("cookies.sqlite");
        rusqlite::Connection::open(&db).unwrap().execute_batch(
          "CREATE TABLE moz_cookies(host TEXT); INSERT INTO moz_cookies VALUES('.example.test'),('sub.example.test'),('notexample.test');"
        ).unwrap();
        let storage = profile.join("storage/default");
        let a = storage.join("https+++sub.example.test+8080");
        let b = storage.join("https+++notexample.test");
        for dir in [&a, &b] {
            fs::create_dir_all(dir).unwrap();
        }
        clear(&tmp.0, "history", None).unwrap();
        assert!(db.exists() && a.exists() && b.exists());
        clear(&tmp.0, "domain", Some("example.test")).unwrap();
        assert!(!a.exists() && b.exists());
        let remaining: String = rusqlite::Connection::open(&db)
            .unwrap()
            .query_row("SELECT group_concat(host) FROM moz_cookies", [], |row| {
                row.get(0)
            })
            .unwrap();
        assert_eq!(remaining, "notexample.test");
        clear(&tmp.0, "all", None).unwrap();
        assert!(!profile.exists());
    }

    #[test]
    fn browser_profile_maintenance_releases_exclusivity_without_affecting_other_agents() {
        let tmp = ScratchDir::new(&env::temp_dir(), "profile-lock").unwrap();
        let other = ScratchDir::new(&env::temp_dir(), "profile-other").unwrap();
        let held = lock(&tmp.0).unwrap();
        assert!(lock(&tmp.0).is_err());
        assert!(lock(&other.0).is_ok());
        drop(held);
        assert!(lock(&tmp.0).is_ok());
    }

    #[test]
    fn browser_retention_preserves_never_expire_and_bounds_idle_profiles() {
        let tmp = ScratchDir::new(&env::temp_dir(), "browser-expire").unwrap();
        let path = tmp.0.join("checkpoint");
        fs::File::create(&path)
            .unwrap()
            .set_modified(std::time::UNIX_EPOCH)
            .unwrap();
        assert!(expired(&tmp.0, &path, 30).unwrap());
        assert!(!expired(&tmp.0, &path, 0).unwrap());
    }
}
