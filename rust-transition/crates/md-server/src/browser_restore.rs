//! Use the driver restore key as the only durable state. A dry run has a
//! separate HOME and socket, starts on about:blank and receives no origins.
use super::*;
use crate::routes_backup::ScratchDir;
use std::collections::HashMap;

fn destination(session: &Path) -> PathBuf {
    let name = session_name(session);
    session
        .join(".agent-browser/sessions")
        .join(format!("{name}-{name}.json"))
}

pub(super) fn prepare(session: &Path) -> Result<PathBuf> {
    private_dir(session)?;
    let root = session.join(".agent-browser");
    for p in [&root, &root.join("sessions")] {
        if !p.exists() {
            private_dir(p)?;
        }
        ensure!(fs::symlink_metadata(p)?.is_dir(), "Invalid browser storage");
    }
    Ok(destination(session))
}

pub(crate) fn read(path: &Path) -> Result<Option<Value>> {
    match fs::symlink_metadata(path) {
        Err(e) if e.kind() == io::ErrorKind::NotFound => return Ok(None),
        Ok(m) if m.is_file() => {}
        _ => bail!("Invalid browser state path"),
    }
    let doc: Value = serde_json::from_slice(&fs::read(path)?)?;
    ensure!(
        doc["cookies"].is_array() && doc["origins"].is_array(),
        "Incomplete browser state"
    );
    Ok(Some(doc))
}

pub(crate) fn replace(path: &Path, doc: &Value) -> Result<()> {
    let parent = path.parent().context("Invalid browser directory")?;
    let temp = ScratchDir::new(parent, "restore")?;
    let file = temp.0.join("checkpoint");
    let mut options = fs::OpenOptions::new();
    options.create_new(true).write(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        options.mode(0o600);
    }
    let mut out = options.open(&file)?;
    serde_json::to_writer(&mut out, doc)?;
    out.sync_all()?;
    fs::rename(file, path)?;
    Ok(())
}

// The driver may auto-save during launch. This short-lived undo file exists
// only until the first verified blank page, never during real browsing.
fn undo(session: &Path) -> PathBuf {
    session.join(".restore-in-progress")
}

pub(crate) fn pending(session: &Path) -> bool {
    undo(session).try_exists().unwrap_or(true)
}

pub(crate) fn recover(session: &Path) -> Result<()> {
    if pending(session) {
        let path = prepare(session)?;
        let guard = undo(session);
        read(&guard)?.context("Invalid restore guard")?;
        fs::rename(guard, path)?;
    }
    Ok(())
}

fn key(c: &Value) -> Option<(&str, &str, &str)> {
    Some((
        c["domain"].as_str()?,
        c["path"].as_str()?,
        c["name"].as_str()?,
    ))
}

fn complete(expected: &Value, actual: &Value) -> bool {
    let (Some(before), Some(after)) =
        (expected["cookies"].as_array(), actual["cookies"].as_array())
    else {
        return false;
    };
    let index: HashMap<_, _> = after.iter().filter_map(|c| Some((key(c)?, c))).collect();
    let now = md_core::time::now_ms() as f64 / 1000.;
    before.iter().all(|c| {
        if c["expires"].as_f64().is_some_and(|t| t >= 0. && t <= now) {
            return true;
        }
        let Some(saved) = key(c).and_then(|k| index.get(&k)) else {
            return false;
        };
        c["value"].is_string()
            && ["value", "httpOnly", "secure", "sameSite"]
                .iter()
                .all(|k| saved[k] == c[k])
    })
}

pub(super) async fn close(data: &Path, session: &Path) -> Result<()> {
    let driver = driver(data).context("Browser unavailable")?;
    let mut command = browser_command(&driver, data, session, 365);
    command.arg("close");
    let res = checked_output(command, Duration::from_secs(30)).await;
    for _ in 0..40 {
        if !session_is_running(data, session) {
            return res.map(|_| ());
        }
        tokio::time::sleep(Duration::from_millis(50)).await;
    }
    bail!("Browser close unconfirmed")
}

async fn compare(data: &Path, session: &Path, expected: &Value, mut start: Command) -> Result<()> {
    start.args(["get", "url"]);
    checked_output(start, Duration::from_secs(35)).await?;
    let tmp = ScratchDir::new(session, "check")?;
    let file = tmp.0.join("state.json");
    let mut save = browser_command(
        &driver(data).context("Browser unavailable")?,
        data,
        session,
        365,
    );
    save.args(["state", "save"]).arg(&file);
    checked_output(save, Duration::from_secs(15)).await?;
    let actual = read(&file)?.context("Missing browser state")?;
    ensure!(complete(expected, &actual), "Incomplete browser restore");
    Ok(())
}

pub(crate) async fn import(
    data: &Path,
    batch: (Vec<Value>, Vec<Value>),
) -> Result<(usize, usize), String> {
    let session = operator_session(data);
    if session_is_running(data, &session) {
        return Err("The shared browser is in use. Save & close before importing.".into());
    }
    let storage = "Cannot safely update the saved browser. Check storage and try again.";
    let path = prepare(&session).map_err(|_| storage)?;
    recover(&session).map_err(|_| storage)?;
    let previous = read(&path).map_err(|_| "Saved state is unreadable. Import cancelled.")?;
    let mut doc = previous
        .clone()
        .unwrap_or_else(|| json!({"cookies":[],"origins":[]}));
    let counts = crate::browser_manage::merge_import(&mut doc, batch)?;
    if !doc["cookies"].as_array().is_some_and(Vec::is_empty) {
        probe(data, &session, &doc).await.map_err(
            |_| "Firefox could not verify the complete cookie set. Nothing was imported.",
        )?;
    }
    if session_is_running(data, &session) || read(&path).map_err(|_| storage)? != previous {
        return Err("Browser state changed. Review it before importing again.".into());
    }
    replace(&path, &doc).map_err(|_| storage)?;
    Ok(counts)
}

async fn probe(data: &Path, parent: &Path, doc: &Value) -> Result<()> {
    let tmp = ScratchDir::new(parent, "validation")?;
    let session = tmp
        .0
        .join(format!("check-{}", uuid::Uuid::new_v4().simple()));
    let path = prepare(&session)?;
    private_dir(&sockets(data))?;
    fs::write(session.join("config.json"), "{}")?;
    replace(&path, &json!({"cookies":doc["cookies"],"origins":[]}))?;
    let mut start = browser_command(
        &driver(data).context("Missing driver")?,
        data,
        &session,
        365,
    );
    start
        .env("AGENT_BROWSER_RESTORE_SAVE", "never")
        .arg("--executable-path")
        .arg(firefox(data).context("Missing Firefox")?);
    let result = compare(data, &session, doc, start).await;
    if session_is_running(data, &session) {
        close(data, &session).await?;
    }
    result
}

// Check the actual cold session before navigation. Once a page has loaded,
// cookie changes (including sign-out) belong to the browser and must stand.
pub(super) async fn cold_start(
    data: &Path,
    session: &Path,
    days: u32,
    start: Command,
) -> Result<()> {
    let path = prepare(session)?;
    recover(session)?;
    let Some(doc) = read(&path)? else {
        return Ok(());
    };
    if doc["cookies"].as_array().is_some_and(Vec::is_empty) {
        return Ok(());
    }
    if days > 0
        && fs::metadata(&path)?
            .modified()?
            .elapsed()
            .is_ok_and(|age| age.as_secs() >= u64::from(days) * 86400)
    {
        return Ok(());
    }
    let guard = undo(session);
    replace(&guard, &doc)?;
    if compare(data, session, &doc, start).await.is_err() {
        if session_is_running(data, session) {
            close(data, session).await?;
        }
        recover(session)?;
        bail!("Could not restore all saved cookies")
    }
    fs::remove_file(guard)?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn partial_or_changed_restores_fail_but_expiry_is_respected() {
        let c = json!({"name":"fixture","domain":"example.test","path":"/","value":"a","secure":true,"expires":-1});
        let mut expected = json!({"cookies":[c]});
        assert!(complete(&expected, &expected));
        assert!(!complete(&expected, &json!({"cookies":[]})));
        let mut changed = expected.clone();
        changed["cookies"][0]["secure"] = json!(false);
        assert!(!complete(&expected, &changed));
        expected["cookies"][0]["expires"] = json!(1);
        assert!(complete(&expected, &json!({"cookies":[]})));
    }
    #[test]
    fn interrupted_restore_rolls_back_once_and_never_undoes_a_later_logout() {
        let tmp = ScratchDir::new(&env::temp_dir(), "restore-guard").unwrap();
        let session = operator_session(&tmp.0);
        let path = prepare(&session).unwrap();
        let prior = json!({"cookies":[{"name":"fixture"}],"origins":[]});
        let empty = json!({"cookies":[],"origins":[]});
        replace(&undo(&session), &prior).unwrap();
        replace(&path, &empty).unwrap();
        recover(&session).unwrap();
        assert_eq!(read(&path).unwrap(), Some(prior));
        assert!(!pending(&session));
        replace(&path, &empty).unwrap();
        recover(&session).unwrap();
        assert_eq!(read(&path).unwrap(), Some(empty));
    }
    #[test]
    fn corrupt_state_is_not_an_empty_session() {
        let tmp = ScratchDir::new(&env::temp_dir(), "corrupt").unwrap();
        let session = operator_session(&tmp.0);
        let path = prepare(&session).unwrap();
        fs::write(&path, b"{").unwrap();
        assert!(read(&path).is_err());
        assert_eq!(fs::read(path).unwrap(), b"{");
    }
}
