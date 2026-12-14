//! Read the signed-in identity from the CLI's documented status-line payload.

use portable_pty::{CommandBuilder, PtySize, native_pty_system};
use serde::Deserialize;
use std::{
    fs::{self, DirBuilder, File},
    io::{self, Read},
    os::unix::fs::DirBuilderExt,
    path::{Path, PathBuf},
    thread,
    time::{Duration, Instant},
};

const TIMEOUT: Duration = Duration::from_secs(4);

struct ProbeDir(PathBuf);

impl ProbeDir {
    fn new() -> io::Result<Self> {
        let path = std::env::temp_dir().join(format!("md-agy-account-{}", uuid::Uuid::new_v4()));
        DirBuilder::new().mode(0o700).create(&path)?;
        Ok(Self(path))
    }
}

impl Drop for ProbeDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

fn parse_email(input: impl Read) -> Option<String> {
    #[derive(Deserialize)]
    struct StatusLine {
        product: String,
        email: Option<String>,
    }
    let status: StatusLine = serde_json::from_reader(input.take(64 * 1024)).ok()?;
    let email = status.email?;
    let (name, domain) = email.split_once('@')?;
    (status.product == "antigravity"
        && email.len() <= 254
        && !email
            .chars()
            .any(|ch| ch.is_whitespace() || ch.is_control())
        && !name.is_empty()
        && !domain.is_empty()
        && !domain.contains('@'))
    .then_some(email)
}

pub fn signed_in_email(executable: &Path) -> Option<String> {
    let scratch = ProbeDir::new().ok()?;
    let output = scratch.0.join("status.json");
    let quoted_path = output.to_str()?.replace('\'', "'\"'\"'");
    let settings = serde_json::json!({
        "statusLine": { "type": "command", "enabled": true, "command": format!("/bin/cat > '{quoted_path}'") }
    });
    let pty = native_pty_system()
        .openpty(PtySize {
            rows: 28,
            cols: 120,
            pixel_width: 0,
            pixel_height: 0,
        })
        .ok()?;
    let mut reader = pty.master.try_clone_reader().ok()?;
    let mut command = CommandBuilder::new(executable);
    command.cwd(&scratch.0);
    command.args([
        "--log-file",
        "/dev/null",
        "--settings",
        &settings.to_string(),
    ]);
    command.env("AGY_CLI_DISABLE_AUTO_UPDATE", "true");
    command.env("BROWSER", "/usr/bin/true");
    command.env("NO_BROWSER", "1");
    command.env("TERM", "xterm-256color");
    command.env_remove("GEMINI_API_KEY");
    command.env_remove("GOOGLE_API_KEY");
    let mut child = pty.slave.spawn_command(command).ok()?;
    drop(pty.slave);

    // Discard terminal output. The documented payload is emitted before workspace
    // trust is granted, so the probe never has to send input to the CLI.
    thread::spawn(move || {
        let _ = io::copy(&mut reader, &mut io::sink());
    });
    let started = Instant::now();
    let email = loop {
        if let Some(email) = File::open(&output).ok().and_then(parse_email) {
            break Some(email);
        }
        if started.elapsed() >= TIMEOUT || !matches!(child.try_wait(), Ok(None)) {
            break None;
        }
        thread::sleep(Duration::from_millis(40));
    };
    if matches!(child.try_wait(), Ok(None)) {
        let _ = child.kill();
        let _ = child.wait();
    }
    email
}

#[cfg(test)]
mod tests {
    use super::parse_email;

    #[test]
    fn uses_only_the_cli_account_email_field() {
        let valid = br#"{"product":"antigravity","email":"designer@example.com","agent_state":"initializing"}"#;
        assert_eq!(
            parse_email(&valid[..]).as_deref(),
            Some("designer@example.com")
        );
        for invalid in [
            r#"{"product":"antigravity"}"#,
            r#"{"product":"antigravity","email":"hint@example.com another@example.com"}"#,
            r#"{"product":"other","email":"designer@example.com"}"#,
            r#"{"product":"antigravity","model":{"email":"designer@example.com"}}"#,
        ] {
            assert_eq!(parse_email(invalid.as_bytes()), None);
        }
    }
}
