//! Validate the exact image and the final totals from the isolated Office drill.
use anyhow::{Context, Result, ensure};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Deserialize)]
#[serde(rename_all = "PascalCase")]
struct Image {
    id: String,
    os: String,
    architecture: String,
    config: Config,
}

#[derive(Deserialize)]
struct Config {
    #[serde(rename = "Labels")]
    labels: HashMap<String, String>,
}

#[derive(Debug, Deserialize, Serialize, PartialEq, Eq)]
pub struct Candidate {
    pub revision: String,
    pub image_id: String,
}

#[derive(Debug, Deserialize, Serialize, PartialEq, Eq)]
pub struct Totals {
    pub cycles: u32,
    pub handoffs: u32,
    pub restarts: u32,
    pub lost: u32,
    pub duplicates: u32,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct Report {
    pub candidate: Candidate,
    pub totals: Totals,
}

fn hex(value: &str, size: usize) -> bool {
    value.len() == size
        && value
            .bytes()
            .all(|b| b.is_ascii_hexdigit() && !b.is_ascii_uppercase())
}

impl Candidate {
    pub fn new(revision: String, image_id: String) -> Result<Self> {
        ensure!(hex(&revision, 40), "expected a full Git revision");
        ensure!(
            image_id.strip_prefix("sha256:").is_some_and(|s| hex(s, 64)),
            "expected an immutable Docker image ID"
        );
        Ok(Self { revision, image_id })
    }

    pub fn check_image(&self, json: &[u8]) -> Result<()> {
        let [image]: [Image; 1] =
            serde_json::from_slice(json).context("expected exactly one inspected image")?;
        ensure!(image.id == self.image_id, "image ID changed");
        ensure!(
            image.os == "linux" && image.architecture == "amd64",
            "expected linux/amd64"
        );
        ensure!(
            image.config.labels.get("org.opencontainers.image.revision") == Some(&self.revision),
            "Office revision label mismatch"
        );
        Ok(())
    }

    pub fn check_prior(&self, json: &[u8]) -> Result<()> {
        let prior: Report =
            serde_json::from_slice(json).context("invalid Office release report")?;
        ensure!(
            prior.candidate == *self,
            "published image differs from the tested build"
        );
        prior.totals.check()
    }
}

impl Totals {
    fn check(&self) -> Result<()> {
        ensure!(
            self.cycles == 3 && self.handoffs == 9 && self.restarts == 1,
            "incomplete coordination drill: {self:?}"
        );
        ensure!(
            self.lost == 0 && self.duplicates == 0,
            "incorrect delivery totals: {self:?}"
        );
        Ok(())
    }

    pub fn from_log(log: &str) -> Result<Self> {
        #[derive(Deserialize)]
        struct Completion {
            finished: f64,
            #[serde(flatten)]
            totals: Totals,
        }
        let last = log
            .trim()
            .lines()
            .next_back()
            .context("empty coordination log")?;
        let completion: Completion =
            serde_json::from_str(last).context("missing final coordination totals")?;
        ensure!(completion.finished > 0.0, "invalid completion timestamp");
        completion.totals.check()?;
        Ok(completion.totals)
    }
}

#[cfg(test)]
mod tests;
