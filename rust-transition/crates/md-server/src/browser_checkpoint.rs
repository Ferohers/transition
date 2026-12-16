//! Operator Save & close uses the same restore key as the managed Firefox driver.
use super::*;

fn verify(path: &Path) -> Result<()> {
    restore::read(path)?.context("Missing browser checkpoint")?;
    Ok(())
}

// Do not close the live window until the driver has written a complete checkpoint.
// No cookie data, URLs or driver diagnostics belong in the API error response.
pub(crate) async fn save_and_close(data: &Path) -> Result<bool> {
    let session = operator_session(data);
    if restore::pending(&session) {
        if session_is_running(data, &session) {
            restore::close(data, &session).await?;
        }
        restore::recover(&session)?;
        bail!("Recovered interrupted restore");
    }
    if !session_is_running(data, &session) {
        return Ok(false);
    }
    let driver = driver(data).context("No browser driver")?;
    let destination = restore::prepare(&session)?;
    let tmp = crate::routes_backup::ScratchDir::new(&session, "browser-save")?;
    let stage = tmp.0.join("state.json");
    let mut save = browser_command(&driver, data, &session, 365);
    save.args(["state", "save"]).arg(&stage);
    checked_output(save, Duration::from_secs(45)).await?;
    verify(&stage)?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        fs::set_permissions(&stage, fs::Permissions::from_mode(0o600))?;
    }
    fs::File::open(&stage)?.sync_all()?;
    fs::rename(stage, &destination)?;
    restore::close(data, &session).await?;
    verify(&destination)?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        fs::set_permissions(destination, fs::Permissions::from_mode(0o600))?;
    }
    Ok(true)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reject_incomplete_browser_saves_and_allow_explicit_signout() {
        let tmp =
            crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "checkpoint").unwrap();
        let file = tmp.0.join("state.json");
        for data in [
            "{",
            "{}",
            r#"{"cookies":[]}"#,
            r#"{"cookies":[],"origins":null}"#,
        ] {
            fs::write(&file, data).unwrap();
            assert!(verify(&file).is_err());
        }
        fs::write(&file, r#"{"cookies":[],"origins":[]}"#).unwrap();
        verify(&file).unwrap();
    }
}
