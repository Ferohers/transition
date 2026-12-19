//! Provider quota & rate-limit log parsers.

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct QuotaAlert {
    pub session_id: String,
    pub reset_at: String,
}

fn extract_reset_hint(line: &str) -> String {
    let lower = line.to_ascii_lowercase();
    lower
        .split_once("reset at")
        .map(|(_, rest)| {
            rest.trim_start()
                .split(['.', '\n', '\r', '"'])
                .next()
                .unwrap_or("")
                .trim()
                .to_string()
        })
        .filter(|s| s.chars().any(|c| c.is_ascii_digit()))
        .unwrap_or_default()
}

/// Parses one `opencode.log` line for primary-session quota exhaustion.
/// Ignores benign background title-generator errors (`small=true` / `agent=title`).
pub fn parse_opencode_quota_error_line(line: &str) -> Option<QuotaAlert> {
    if !line.contains("level=ERROR")
        || (!line.contains("stream error") && !line.contains("Failed to drain Session"))
    {
        return None;
    }
    if line.contains("small=true") || line.contains("agent=title") {
        return None;
    }
    let lower = line.to_ascii_lowercase();
    let is_quota = lower.contains("free usage limit reached")
        || lower.contains("insufficient balance")
        || lower.contains("out of free messages")
        || lower.contains("credit balance")
        || lower.contains("has been deprecated");
    if !is_quota {
        return None;
    }
    let sid_raw = line
        .split("session.id=")
        .nth(1)
        .or_else(|| line.split("sessionID=").nth(1))?;
    let session_id = sid_raw
        .split_whitespace()
        .next()
        .unwrap_or("")
        .trim_matches('"')
        .to_string();
    if session_id.is_empty() {
        return None;
    }
    Some(QuotaAlert {
        session_id,
        reset_at: extract_reset_hint(line),
    })
}

/// Detects OpenCode free-tier quota wording from normalized ANSI-stripped terminal text.
/// Returns the reset hint string when matched (or empty string if none present).
pub fn credit_exhausted_in_normalized_text(norm: &str) -> Option<String> {
    // Terminal output includes reports, tool input and past conversations.
    // Require a provider notice at the start of a displayed line.
    let line = norm.trim_start_matches([' ', '┃', '│', '▌', '▍', '╎', '⚠', '\u{fe0f}']);
    let notice = ["ai_apicallerror: ", "ai.error: ", "error: "]
        .iter()
        .find_map(|prefix| line.strip_prefix(prefix))
        .unwrap_or(line);
    if let Some(suffix) = notice.strip_prefix("free usage limit reached") {
        let detail = suffix.strip_prefix(". ").unwrap_or_default();
        if matches!(suffix, "" | "." | "!") || (notice != line && suffix.starts_with(['.', '!', ':']))
            || ["free models work in opencode", "connect a provider", "they reset at ", "reset at "]
                .iter().any(|prefix| detail.starts_with(prefix))
        {
            return Some(extract_reset_hint(notice));
        }
    }
    let exhausted = [
        "you've used today's free messages",
        "you have used today's free messages",
        "you've used all your free messages",
        "you've used all of today's free messages",
        "you have used all your free messages",
        "you're out of free messages",
        "out of free messages",
    ].iter().any(|prefix| notice.starts_with(prefix));
    if !exhausted {
        return None;
    }
    let reset = extract_reset_hint(notice);
    (!reset.is_empty()).then_some(reset)
}

/// Agy ACP can return an individual-quota warning as its entire visible reply.
pub(crate) fn agy_acp_quota_notice(text: &str) -> Option<&str> {
    let text = text.trim();
    let warning = text
        .strip_prefix('⚠')?
        .trim_start_matches('\u{fe0f}')
        .trim_start();
    let suffix = warning
        .strip_prefix(
            "Individual quota reached. Please upgrade your subscription to increase your limits.",
        )?
        .trim();
    if !suffix.is_empty() {
        let duration = suffix.strip_prefix("Resets in ")?.strip_suffix('.')?;
        if !duration.starts_with(|ch: char| ch.is_ascii_digit())
            || !duration
                .chars()
                .all(|ch| ch.is_ascii_digit() || matches!(ch, 'd' | 'h' | 'm' | 's'))
        {
            return None;
        }
    }
    Some(text)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn recognizes_the_standalone_agy_quota_notice() {
        let quota = "⚠ Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 63h4m44s.";
        assert_eq!(agy_acp_quota_notice(quota), Some(quota));
        assert_eq!(
            agy_acp_quota_notice(&format!("Discussion about this warning: {quota}")),
            None
        );
        assert_eq!(
            agy_acp_quota_notice(&format!("{quota}\nHere is the requested report.")),
            None
        );
    }

    #[test]
    fn parses_primary_session_quota_and_ignores_title_agent() {
        let real = r#"ERROR 2026-12-01T14:42:59 service=session.processor level=ERROR session.id=ses_abc123 small=false agent=build error="AI_APICallError: Free usage limit reached. They reset at 3:45 AM." stream error"#;
        let parsed = parse_opencode_quota_error_line(real).unwrap();
        assert_eq!(parsed.session_id, "ses_abc123");
        assert_eq!(parsed.reset_at, "3:45 am");

        let title = r#"ERROR 2026-12-01T14:42:59 level=ERROR session.id=ses_abc123 small=true agent=title error="Insufficient balance" stream error"#;
        assert_eq!(parse_opencode_quota_error_line(title), None);

        let deprecated = r#"timestamp=2026-12-01T19:26:46.131Z level=ERROR run=4b3d7aa4 message="stream error" providerID=opencode modelID=beam-free session.id=ses_dccf61d9d small=false agent=build mode=primary error.error="AI_APICallError: Model beam-free has been deprecated.""#;
        let dep_parsed = parse_opencode_quota_error_line(deprecated).unwrap();
        assert_eq!(dep_parsed.session_id, "ses_dccf61d9d");

        let drain_err = r#"timestamp=2026-12-04T08:26:08.409Z level=ERROR run=be91b7e9 message="Failed to drain Session" cause="AI.Error: Free usage limit reached. Free models work in OpenCode (https://opencode.ai); subscribe to OpenCode Go to keep going: https://opencode.ai/go" role=server sessionID=ses_657a4ef794424e348ce8039c56b94aef"#;
        let drain_parsed = parse_opencode_quota_error_line(drain_err).unwrap();
        assert_eq!(
            drain_parsed.session_id,
            "ses_657a4ef794424e348ce8039c56b94aef"
        );
    }
}
