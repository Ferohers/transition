//! Read-only release checks. Only the GitHub workflow can publish the image.
mod live;

use anyhow::{Context, Result, ensure};
use md_release::{Candidate, Report, Totals};
use std::{
    env, fs,
    io::Write,
    process::{Command, Stdio},
};

fn checked(command: &mut Command) -> Result<Vec<u8>> {
    let output = command
        .stderr(Stdio::inherit())
        .output()
        .with_context(|| format!("starting {command:?}"))?;
    ensure!(
        output.status.success(),
        "{command:?} exited with {}",
        output.status
    );
    Ok(output.stdout)
}

fn main() -> Result<()> {
    let mut args = env::args().skip(1);
    let first = args.next().context("missing Git revision or live check")?;
    if matches!(first.as_str(), "--snapshot" | "--compare") {
        let prior = if first == "--compare" {
            Some(fs::read(args.next().context("missing snapshot path")?)?)
        } else {
            None
        };
        ensure!(args.next().is_none(), "use --snapshot or --compare FILE");
        return live::check(prior.as_deref());
    }
    let candidate = Candidate::new(first, args.next().context("missing image ID")?)?;
    if let Some(path) = args.next() {
        ensure!(
            args.next().is_none(),
            "expected revision, image ID and optional prior report"
        );
        candidate.check_prior(&fs::read(path).context("reading previous release report")?)?;
    }
    candidate.check_image(&checked(Command::new("docker").args([
        "image",
        "inspect",
        &candidate.image_id,
    ]))?)?;
    let drill = checked(Command::new("sh").args([
        concat!(
            env!("CARGO_MANIFEST_DIR"),
            "/../../deployment/coordination-soak.sh"
        ),
        "--check-only",
        &candidate.image_id,
    ]))?;
    let log = std::str::from_utf8(&drill)?;
    eprint!("{log}");
    let totals = Totals::from_log(log)?;
    if let Some(path) = env::var_os("GITHUB_STEP_SUMMARY") {
        let mut summary = fs::OpenOptions::new()
            .create(true)
            .append(true)
            .open(path)?;
        writeln!(
            summary,
            "### Office release check\n\nCommit `{}`  \nImage `{}`  \n{} handoffs across {} cycles and {} restart. No losses or duplicates.",
            candidate.revision, candidate.image_id, totals.handoffs, totals.cycles, totals.restarts
        )?;
    }
    println!(
        "{}",
        serde_json::to_string_pretty(&Report { candidate, totals })?
    );
    Ok(())
}
