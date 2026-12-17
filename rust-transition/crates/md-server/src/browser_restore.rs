//! Checkpoints bootstrap a profile or supplement a clean close. A dry run has a
//! separate HOME and socket, starts on about:blank and receives no origins.
use super::*;
use crate::routes_backup::ScratchDir;
use std::collections::HashMap;

// Only Office-authored messages may cross the browser API boundary.
#[derive(Debug)]
struct Notice(&'static str);
impl std::fmt::Display for Notice {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.write_str(self.0)
    }
}

pub(super) fn public_error(err: anyhow::Error) -> anyhow::Error {
    let message = err
        .downcast_ref::<Notice>()
        .map(|n| n.0)
        .unwrap_or("Could not prepare the saved browser. Check storage and try again.");
    anyhow::anyhow!(message)
}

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

// Firefox applies the saved list in order. A later expiration can be
// a deletion, so resolve collisions BEFORE filtering by lifetime. Only
// driver checkpoints use this rule. Incoming exports reject duplicates.
pub(crate) fn effective(doc: &Value) -> Option<Vec<&Value>> {
    let cookies = doc["cookies"].as_array()?;
    let mut seen = HashMap::new();
    let mut entries = Vec::new();
    let now = md_core::time::now_ms() as f64 / 1000.;
    for c in cookies.iter().rev() {
        let id = key(c)?;
        if !c["value"].is_string()
            || !c["partitionKey"].is_null()
            || c["partitioned"] == true
            || c["firstPartyDomain"]
                .as_str()
                .is_some_and(|d| !d.is_empty())
        {
            return None;
        }
        if let Some(last) = seen.insert(id, c) {
            if ["secure", "httpOnly", "sameSite", "hostOnly", "session"]
                .iter()
                .any(|k| c[k] != last[k])
            {
                return None;
            }
            continue;
        }
        if !c["expires"].as_f64().is_some_and(|t| t >= 0. && t <= now) {
            entries.push(c);
        }
    }
    entries.reverse();
    Some(entries)
}

// Record only the existing third-party rows that could collide with this
// restore. Keep no raw values or database handle across Firefox startup.
struct Partition {
    digest: [u8; 32],
    expires: i64,
    secure: bool,
    http_only: bool,
    same_site: i64,
}

impl Partition {
    fn matches(&self, row: &Value) -> bool {
        let Some(value) = row["value"].as_str() else {
            return false;
        };
        let Some(expires) = row["expires"].as_f64() else {
            return false;
        };
        let same_site = match self.same_site {
            0 => "None",
            1 => "Lax",
            2 => "Strict",
            _ => return false,
        };
        row["secure"] == self.secure
            && row["httpOnly"] == self.http_only
            && row["sameSite"] == same_site
            && row["session"] == false
            // Firefox stores milliseconds. The pinned driver rounds to
            // whole seconds, including rounding exactly 500 ms up.
            && expires == (self.expires as f64 / 1000.0).round()
            && self.digest == <[u8; 32]>::from(Sha256::digest(value.as_bytes()))
    }
}

type Partitions = HashMap<(String, String, String), Vec<Partition>>;

fn partitions(session: &Path, expected: &Value) -> Result<Partitions> {
    let mut known = HashMap::new();
    if expected["officeNative"] != true || expected["cookies"].as_array().is_none_or(Vec::is_empty)
    {
        return Ok(known);
    }
    let Some(db) = profile::cookie_reader(session)? else {
        return Ok(known);
    };
    let mut select = db.prepare(
        "SELECT value, expiry, isSecure, isHttpOnly, sameSite FROM moz_cookies
         WHERE name=?1 AND host=?2 AND path=?3 AND expiry>?4
           AND instr(originAttributes,'partitionKey=')>0",
    )?;
    let now = md_core::time::now_ms();
    for c in expected["cookies"].as_array().context("Missing cookies")? {
        let (host, path, name) = key(c).context("Invalid cookie key")?;
        let mut rows = select.query((name, host, path, now))?;
        while let Some(row) = rows.next()? {
            known
                .entry((host.into(), path.into(), name.into()))
                .or_insert_with(Vec::new)
                .push(Partition {
                    digest: Sha256::digest(row.get_ref(0)?.as_bytes()?).into(),
                    expires: row.get(1)?,
                    secure: row.get(2)?,
                    http_only: row.get(3)?,
                    same_site: row.get(4)?,
                });
        }
    }
    Ok(known)
}

// Match as a multiset. A missing partition, unexplained duplicate or
// missing first-party row must still fail verification, in either order.
fn account_for_partitions(mut known: Partitions, actual: &mut Value) -> bool {
    if known.is_empty() {
        return true;
    }
    let Some(rows) = actual["cookies"].as_array_mut() else {
        return false;
    };
    rows.retain(|row| {
        let Some(group) = key(row)
            .and_then(|(host, path, name)| known.get_mut(&(host.into(), path.into(), name.into())))
        else {
            return true;
        };
        let Some(i) = group.iter().position(|p| p.matches(row)) else {
            return true;
        };
        group.swap_remove(i);
        false
    });
    known.values().all(Vec::is_empty)
}

fn complete(expected: &Value, actual: &Value) -> bool {
    let (Some(before), Some(after)) = (effective(expected), actual["cookies"].as_array()) else {
        return false;
    };
    // Firefox can return a partitioned and an unpartitioned native cookie
    // under the same driver key. Unrelated rows are outside this restore.
    // A requested key must still have exactly one unambiguous match.
    let native = expected["officeNative"] == true;
    let mut requested = HashMap::with_capacity(before.len());
    for cookie in before {
        let Some(id) = key(cookie) else { return false };
        requested.insert(id, Some(cookie));
    }
    for saved in after {
        let Some(id) = key(saved) else { return false };
        let Some(entry) = requested.get_mut(&id) else {
            if native {
                continue;
            }
            return false;
        };
        let Some(cookie) = entry.take() else {
            return false;
        };
        if !saved["partitionKey"].is_null()
            || saved["partitioned"] == true
            || saved["firstPartyDomain"]
                .as_str()
                .is_some_and(|d| !d.is_empty())
            || ["value", "httpOnly", "secure", "sameSite"]
                .iter()
                .any(|k| saved[k] != cookie[k])
        {
            return false;
        }
    }
    requested.values().all(Option::is_none)
}

pub(super) async fn close(data: &Path, session: &Path) -> Result<()> {
    let driver = driver(data).context("Browser unavailable")?;
    let mut command = browser_command(&driver, data, session, 365);
    command.arg("close");
    let res = checked_output(command, Duration::from_secs(30)).await;
    for _ in 0..40 {
        if !session_is_running(data, session) {
            res?;
            if profile::note_driver_close(session).is_err() {
                tracing::warn!("Could not record an early Firefox shutdown");
            }
            return Ok(());
        }
        tokio::time::sleep(Duration::from_millis(50)).await;
    }
    bail!("Browser close unconfirmed")
}

async fn compare(data: &Path, session: &Path, expected: &Value, mut start: Command) -> Result<()> {
    let known = partitions(session, expected)?;
    start.args(["get", "url"]);
    checked_output(start, Duration::from_secs(35))
        .await
        .context(Notice(
            "Firefox could not start. Check the browser driver and try again.",
        ))?;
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
    let mut actual = read(&file)?.context("Missing browser state")?;
    if !account_for_partitions(known, &mut actual) || !complete(expected, &actual) {
        return Err(anyhow::anyhow!("Cookie mismatch").context(Notice(
            "Firefox rejected saved cookies. Office kept the previous save. Review affected sites before clearing any data.",
        )));
    }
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
    let (mut cookies, mut origins) = batch;
    for item in cookies.iter_mut().chain(origins.iter_mut()) {
        item["officeImported"] = json!(true);
    }
    let counts = crate::browser_manage::merge_import(&mut doc, (cookies, origins))?;
    doc["cookies"] =
        json!(effective(&doc).ok_or("Conflicting saved browser data. Nothing was imported.")?);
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

// A native profile already contains its durable cookies, localStorage and
// IndexedDB. Never navigate to saved origins just to reconstruct them.
fn startup(doc: &Value, native: bool) -> Result<Value> {
    let mut cookies = Vec::new();
    for mut c in doc["cookies"].as_array().into_iter().flatten().cloned() {
        let imported =
            c.as_object_mut().and_then(|o| o.remove("officeImported")) == Some(json!(true));
        let transient = c["session"] == true || c["expires"].as_f64().is_none_or(|e| e < 0.);
        if !native || imported || (doc["officeClosed"] == true && transient) {
            cookies.push(c);
        }
    }
    let mut origins = Vec::new();
    for mut o in doc["origins"].as_array().into_iter().flatten().cloned() {
        let imported =
            o.as_object_mut().and_then(|o| o.remove("officeImported")) == Some(json!(true));
        if !native || imported {
            origins.push(o)
        }
    }
    let mut staged = json!({"cookies":cookies,"origins":origins,"officeNative":native});
    staged["cookies"] = json!(effective(&staged).context(Notice(
        "Saved cookies have incompatible settings. Review site data before opening Firefox.",
    ))?);
    Ok(staged)
}

pub(super) async fn cold_start(
    data: &Path,
    session: &Path,
    days: u32,
    start: Command,
) -> Result<()> {
    let path = prepare(session)?;
    recover(session)?;
    if profile::expired(session, &path, days)? {
        profile::clear(session, "all", None)?;
        replace(&path, &json!({"cookies":[],"origins":[]}))?;
    }
    let Some(mut doc) = read(&path)? else {
        return Ok(());
    };
    let native = profile::exists(session) && doc["officeMigration"] != true;
    if !native {
        doc["officeMigration"] = json!(true);
    }
    let staged = startup(&doc, native)?;
    let guard = undo(session);
    replace(&guard, &doc)?;
    let verified = async {
        replace(&path, &json!({"cookies":staged["cookies"],"origins":[]}))?;
        compare(data, session, &staged, start).await
    }
    .await;
    if let Err(err) = verified {
        if session_is_running(data, session) {
            close(data, session).await?;
        }
        recover(session)?;
        return Err(err);
    }
    fs::remove_file(guard)?;
    // Only one-time migration and explicit storage imports may load origins.
    // This can rotate cookies. Never put an old checkpoint back afterwards.
    if staged["origins"].as_array().is_some_and(|v| !v.is_empty()) {
        let temp = ScratchDir::new(session, "site-data")?;
        let file = temp.0.join("origins.json");
        replace(&file, &json!({"cookies":[],"origins":staged["origins"]}))?;
        let mut load = browser_command(
            &driver(data).context("Browser unavailable")?,
            data,
            session,
            days,
        );
        load.args(["state", "load"]).arg(file);
        checked_output(load,Duration::from_secs(35)).await.context(Notice("Firefox verified cookies but could not load site storage. Check the live browser before continuing."))?;
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn browser_native_resume_never_replays_origins_or_persistent_cookies() {
        let mut doc = json!({"cookies":[
            {"name":"old","domain":"one.test","path":"/","value":"synthetic","expires":9999999999u64},
            {"name":"transient","domain":"one.test","path":"/","value":"session","expires":-1},
        ],"origins":[{"origin":"https://one.test"}]});
        let cold = startup(&doc, true).unwrap();
        assert_eq!(cold["cookies"], json!([]));
        assert_eq!(cold["origins"], json!([]));
        doc["officeClosed"] = json!(true);
        let clean = startup(&doc, true).unwrap();
        assert_eq!(clean["cookies"], json!([doc["cookies"][1]]));
        assert_eq!(clean["origins"], json!([]));
        let legacy = startup(&doc, false).unwrap();
        assert_eq!(legacy["origins"], doc["origins"]);
        assert_eq!(legacy["cookies"], doc["cookies"]);
        doc["origins"][0]["officeImported"] = json!(true);
        doc["cookies"][0]["officeImported"] = json!(true);
        let explicit = startup(&doc, true).unwrap();
        assert_eq!(explicit["origins"], legacy["origins"]);
        assert_eq!(explicit["cookies"], legacy["cookies"]);
    }
    #[test]
    fn native_restore_requires_the_first_party_cookie_and_every_known_partition() {
        let tmp = ScratchDir::new(&env::temp_dir(), "cookie-partition").unwrap();
        let dir = tmp.0.join("firefox-profile");
        private_dir(&dir).unwrap();
        fs::write(dir.join("user.js"), "").unwrap();
        let db = rusqlite::Connection::open(dir.join("cookies.sqlite")).unwrap();
        db.execute_batch("CREATE TABLE moz_cookies(host,path,name,originAttributes,value,expiry,isSecure,isHttpOnly,sameSite);
            INSERT INTO moz_cookies VALUES ('.example.test','/','theme','^partitionKey=%28https%2Cother.test%29','isolated',4102444800750,1,1,0);
            INSERT INTO moz_cookies VALUES ('.example.test','/','theme','','old',4102444800000,1,1,0);").unwrap();
        drop(db);
        let first = json!({"domain":".example.test","name":"theme","path":"/","value":"new",
            "httpOnly":true,"secure":true,"sameSite":"None","session":false,"expires":4102444800u64});
        let mut third = first.clone();
        third["value"] = json!("isolated");
        third["expires"] = json!(4102444801u64);
        let native = json!({"cookies":[first],"officeNative":true});
        let verify = |rows| {
            let mut actual = json!({"cookies":rows});
            account_for_partitions(partitions(&tmp.0, &native).unwrap(), &mut actual)
                && complete(&native, &actual)
        };
        assert!(verify(vec![&third, &first]));
        assert!(verify(vec![&first, &third]));
        assert!(!verify(vec![&third]));
        assert!(!verify(vec![&first]));
        assert!(!verify(vec![&third, &first, &first]));
        let mut truncated = third.clone();
        truncated["expires"] = json!(4102444800u64);
        assert!(!verify(vec![&truncated, &first]));
        let mut wrong = first.clone();
        wrong["secure"] = json!(false);
        assert!(!verify(vec![&third, &wrong]));
    }

    #[test]
    fn native_check_scopes_ambiguity_to_the_requested_keys() {
        let requested = json!({"domain":"alpha.test","path":"/","name":"session","value":"one","secure":true,"httpOnly":true,"sameSite":"Lax"});
        let other = json!({"domain":"beta.test","path":"/","name":"session","value":"two"});
        let mut partition = other.clone();
        partition["value"] = json!("separate");
        let native = json!({"cookies":[requested],"officeNative":true});
        let actual = json!({"cookies":[other,requested,partition]});
        assert!(complete(&native, &actual));
        assert!(!complete(&json!({"cookies":[requested]}), &actual));
        assert!(!complete(&native, &json!({"cookies":[other,partition]})));
        assert!(!complete(
            &native,
            &json!({"cookies":[requested,requested]})
        ));
        assert!(!complete(&native, &json!({"cookies":[requested,{}]})));
        let mut marked = actual.clone();
        marked["cookies"][1]["partitionKey"] = json!("other");
        assert!(!complete(&native, &marked));
        for field in [
            "value", "httpOnly", "secure", "sameSite", "domain", "path", "name",
        ] {
            let mut changed = actual.clone();
            changed["cookies"][1][field] = json!("changed");
            assert!(!complete(&native, &changed), "{field}");
        }
    }

    #[test]
    fn saved_firefox_duplicates_follow_driver_order_without_reviving_expired_entries() {
        let first = json!({"name":"fixture","domain":"example.test","path":"/","value":"old","secure":true,"expires":-1});
        let mut last = first.clone();
        last["value"] = json!("current");
        let mut other = first.clone();
        other["domain"] = json!(".example.test");
        let mut doc = json!({"cookies":[first,other,last],"origins":[]});
        let restored = json!({"cookies":[other,last],"origins":[]});
        assert!(complete(&doc, &restored));
        assert!(!complete(&doc, &json!({"cookies":[first,other]})));
        assert!(!complete(&doc, &json!({"cookies":[last]})));
        assert!(!complete(&doc, &doc));
        doc["cookies"][2]["expires"] = json!(1);
        assert!(complete(&doc, &json!({"cookies":[other]})));
        assert!(!complete(&doc, &json!({"cookies":[first,other]})));
    }

    #[test]
    fn conflicting_protection_or_partition_scope_cannot_be_collapsed() {
        let c =
            json!({"name":"fixture","domain":"example.test","path":"/","value":"a","secure":true});
        for k in [
            "secure",
            "httpOnly",
            "hostOnly",
            "sameSite",
            "session",
            "partitioned",
            "partitionKey",
        ] {
            let mut doc = json!({"cookies":[c,c]});
            doc["cookies"][1][k] = json!(k != "secure");
            assert!(effective(&doc).is_none(), "{k}");
        }
    }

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
    fn driver_errors_stay_private() {
        let err = anyhow::anyhow!("private-marker").context(Notice("Safe explanation"));
        assert_eq!(public_error(err).to_string(), "Safe explanation");
        assert!(
            !public_error(anyhow::anyhow!("private-marker"))
                .to_string()
                .contains("private-marker")
        );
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
