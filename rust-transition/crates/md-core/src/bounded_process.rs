//! Synchronous probes invoked on blocking threads. Drain both pipes concurrently
//! and enforce one deadline across output, inherited descriptors and process exit.
use std::io::{self, Read};
use std::process::{Command, Output, Stdio};
use std::sync::mpsc;
use std::time::{Duration, Instant};

#[cfg(unix)]
pub fn kill_group(pid: u32) {
    use nix::{
        sys::signal::{Signal, killpg},
        unistd::Pid,
    };
    if let Ok(pid) = i32::try_from(pid)
        && pid > 1
    {
        let _ = killpg(Pid::from_raw(pid), Signal::SIGKILL);
    }
}

pub fn output(cmd: &mut Command, timeout: Duration, cap: usize) -> io::Result<Output> {
    let deadline = Instant::now() + timeout;
    #[cfg(unix)]
    std::os::unix::process::CommandExt::process_group(cmd, 0);
    let mut child = cmd
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()?;
    let (tx, rx) = mpsc::channel();
    let drain = |mut pipe: Box<dyn Read + Send>, index: usize| {
        let tx = tx.clone();
        std::thread::Builder::new().spawn(move || {
            let mut buf = Vec::new();
            let result = pipe
                .by_ref()
                .take(cap as u64 + 1)
                .read_to_end(&mut buf)
                .and_then(|len| {
                    if len > cap {
                        Err(io::Error::other("command output limit exceeded"))
                    } else {
                        Ok(buf)
                    }
                });
            let _ = tx.send((index, result));
        })
    };
    let result = (|| {
        drain(
            Box::new(
                child
                    .stdout
                    .take()
                    .ok_or_else(|| io::Error::other("missing stdout"))?,
            ),
            0,
        )?;
        drain(
            Box::new(
                child
                    .stderr
                    .take()
                    .ok_or_else(|| io::Error::other("missing stderr"))?,
            ),
            1,
        )?;
        let mut buffers = [Vec::new(), Vec::new()];
        for _ in 0..2 {
            let (index, data) = rx
                .recv_timeout(deadline.saturating_duration_since(Instant::now()))
                .map_err(|_| io::Error::from(io::ErrorKind::TimedOut))?;
            buffers[index] = data?;
        }
        let [stdout, stderr] = buffers;
        loop {
            if let Some(status) = child.try_wait()? {
                return Ok(Output {
                    status,
                    stdout,
                    stderr,
                });
            }
            if Instant::now() >= deadline {
                return Err(io::ErrorKind::TimedOut.into());
            }
            std::thread::sleep(Duration::from_millis(2));
        }
    })();
    if result.is_err() {
        #[cfg(unix)]
        kill_group(child.id());
        let _ = child.kill();
        let _ = child.wait();
    }
    result
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;

    #[test]
    fn bounds_output_and_inherited_pipes() {
        let run = |script: &str| {
            output(
                Command::new("/bin/sh").args(["-c", script]),
                Duration::from_millis(200),
                64,
            )
        };
        assert!(run("yes").is_err());
        assert_eq!(
            run("sleep 10 & exit 0").unwrap_err().kind(),
            io::ErrorKind::TimedOut
        );
        let out = run("echo ok; echo detail >&2").unwrap();
        assert_eq!(out.stdout, b"ok\n");
        assert_eq!(out.stderr, b"detail\n");
    }
}
