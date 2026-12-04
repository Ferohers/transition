//! Pure terminal screen, ANSI stripping, prompt-box, and encoding helpers.

pub const PROMPT_TAIL_CHARS: usize = 48;
pub const ASK_ROWS: usize = 12;

const CLAUDE_SUBMIT_KEY: &str = "\x1b[13u";
const CLAUDE_PASTE_MAX_CHARS: usize = 700;
const CLAUDE_PASTE_MAX_LINES: usize = 3;
const PASTE_START: &str = "\x1b[200~";
const PASTE_END: &str = "\x1b[201~";

fn strip_pasted_content_tags(input: &str) -> String {
    let bytes = input.as_bytes();
    let mut out = String::with_capacity(input.len());
    let mut pos = 0;
    while pos < bytes.len() {
        let Some(rel_lt) = input[pos..].find('<') else {
            out.push_str(&input[pos..]);
            break;
        };
        let lt = pos + rel_lt;
        out.push_str(&input[pos..lt]);
        let rest = &input[lt..];
        let is_tag = rest
            .get(..15)
            .is_some_and(|s| s.eq_ignore_ascii_case("<pasted_content"))
            || rest
                .get(..16)
                .is_some_and(|s| s.eq_ignore_ascii_case("</pasted_content"));
        if is_tag && let Some(gt_rel) = rest.find('>') {
            pos = lt + gt_rel + 1;
        } else {
            out.push('<');
            pos = lt + 1;
        }
    }
    out
}

pub fn prompt_tail(text: &str) -> String {
    let cleaned = strip_pasted_content_tags(text);
    let compact: String = cleaned.chars().filter(|c| !c.is_whitespace()).collect();
    let total = compact.chars().count();
    compact
        .chars()
        .skip(total.saturating_sub(PROMPT_TAIL_CHARS))
        .collect()
}

pub fn tail_matches(a: &str, b: &str) -> bool {
    !a.is_empty() && !b.is_empty() && (a == b || a.ends_with(b) || b.ends_with(a))
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SubmitEncoding {
    pub payload: String,
    pub key: &'static str,
    pub bracketed: bool,
    pub pastes: usize,
    pub slash: bool,
}

fn strip_paste_markers(text: &str) -> String {
    text.replace(PASTE_START, "").replace(PASTE_END, "")
}

fn split_pastes(text: &str, max_chars: usize, max_lines: usize) -> Vec<String> {
    let mut out = Vec::new();
    let mut cur = String::new();
    let mut cur_chars = 0usize;
    let mut newlines = 0usize;
    for ch in text.chars() {
        let nl = usize::from(ch == '\n');
        if !cur.is_empty()
            && (cur_chars + 1 > max_chars || newlines + nl > max_lines.saturating_sub(1))
        {
            out.push(std::mem::take(&mut cur));
            cur_chars = 0;
            newlines = 0;
        }
        cur.push(ch);
        cur_chars += 1;
        newlines += nl;
    }
    if !cur.is_empty() {
        out.push(cur);
    }
    out
}

pub fn is_slash_command(text: &str) -> bool {
    let t = text.trim();
    if t.contains('\n') || t.contains('\r') {
        return false;
    }
    let Some(rest) = t.strip_prefix('/') else {
        return false;
    };
    let mut token_len = 0usize;
    for b in rest.bytes() {
        if b.is_ascii_alphanumeric() || matches!(b, b'_' | b':' | b'.' | b'-') {
            token_len += 1;
        } else if b.is_ascii_whitespace() {
            return token_len > 0;
        } else {
            return false;
        }
    }
    token_len > 0
}

pub fn submit_encoding_for(provider: &str, text: &str) -> SubmitEncoding {
    let slash = is_slash_command(text);
    let clean = strip_paste_markers(text);
    if provider == "claude" {
        if slash {
            if clean.chars().count() <= CLAUDE_PASTE_MAX_CHARS {
                return SubmitEncoding {
                    payload: format!("{PASTE_START}{clean}{PASTE_END}"),
                    key: CLAUDE_SUBMIT_KEY,
                    bracketed: true,
                    pastes: 1,
                    slash: true,
                };
            }
            return SubmitEncoding {
                payload: clean,
                key: CLAUDE_SUBMIT_KEY,
                bracketed: false,
                pastes: 0,
                slash: true,
            };
        }
        let normalized = clean.replace("\r\n", "\n").replace('\r', "\n");
        let pieces = split_pastes(&normalized, CLAUDE_PASTE_MAX_CHARS, CLAUDE_PASTE_MAX_LINES);
        let pastes = pieces.len();
        let payload: String = pieces
            .into_iter()
            .map(|p| format!("{PASTE_START}{p}{PASTE_END}"))
            .collect();
        return SubmitEncoding {
            payload,
            key: CLAUDE_SUBMIT_KEY,
            bracketed: pastes > 0,
            pastes,
            slash: false,
        };
    }
    if provider == "antigravity" && text.trim() == "/clear" {
        return SubmitEncoding {
            payload: format!("{} ", text.trim_end()),
            key: "\r",
            bracketed: false,
            pastes: 0,
            slash: true,
        };
    }
    let codex_line = provider == "codex" && !text.is_empty();
    let opencode_slash = provider == "opencode" && slash;
    if !codex_line && !opencode_slash && !text.contains('\n') && !text.contains('\r') {
        return SubmitEncoding {
            payload: text.to_string(),
            key: "\r",
            bracketed: false,
            pastes: 0,
            slash,
        };
    }
    SubmitEncoding {
        payload: format!("{PASTE_START}{clean}{PASTE_END}"),
        key: "\r",
        bracketed: true,
        pastes: 1,
        slash,
    }
}

pub fn command_proof_events(text: &str) -> &'static [&'static str] {
    let cmd = text
        .split_whitespace()
        .next()
        .unwrap_or("")
        .to_ascii_lowercase();
    match cmd.as_str() {
        "/compact" | "/compress" => &["PreCompact", "PostCompact", "SessionStart"],
        "/clear" | "/new" | "/reset" => &["SessionStart"],
        _ => &[],
    }
}

pub fn is_box_rule(line: &str) -> bool {
    let t = line.trim();
    if t.chars().count() < 8 {
        return false;
    }
    let mut horiz = 0usize;
    let mut corners = 0usize;
    let mut other = 0usize;
    for ch in t.chars() {
        match ch {
            '─' | '━' | '═' | '-' | '_' => horiz += 1,
            '╭' | '╮' | '╰' | '╯' | '┌' | '┐' | '└' | '┘' | '+' | '├' | '┤' | '┠' | '┨'
            | '┝' | '┥' => corners += 1,
            ' ' => {}
            _ => other += 1,
        }
    }
    horiz >= 8 && (other == 0 || (corners > 0 && other <= 16))
}

fn has_composer_prompt_prefix(line: &str) -> bool {
    let mut s = line.trim();
    for border in ['│', '┃', '║'] {
        s = s.trim_start_matches(border).trim_end_matches(border).trim();
    }
    ["❯", "›", ">"].iter().any(|m| s.starts_with(m))
}

fn is_background_task_bar(lines: &[String]) -> bool {
    !lines.is_empty()
        && lines.iter().all(|l| {
            let t = l.trim();
            (t.starts_with('●') || t.starts_with('○'))
                && t.contains("] ")
                && (t.ends_with("running") || t.contains("timer") || t.contains("task"))
        })
}

fn extract_box_inner(lines: &[String], top: usize, bot: usize) -> Vec<String> {
    lines[top + 1..bot]
        .iter()
        .map(|l| strip_prompt_chrome(l))
        .filter(|s| !s.is_empty())
        .collect()
}

pub fn input_box_text(lines: &[String]) -> Option<String> {
    let limit = lines.len();
    let start_scan = limit.saturating_sub(48);
    let rules: Vec<usize> = (start_scan..limit).filter(|&i| is_box_rule(&lines[i])).collect();
    if rules.len() >= 2 {
        // Prefer the lowest rule pair containing an actual composer prompt marker (`❯` / `›` / `>`),
        // skipping Agy's bottom background-task bar (`● [HH:MM:SS] ... running`) below the composer.
        for pair in rules.windows(2).rev() {
            let (top, bot) = (pair[0], pair[1]);
            if bot > top + 1 && bot - top <= 40 && lines[top + 1..bot].iter().any(|l| has_composer_prompt_prefix(l)) {
                return Some(extract_box_inner(lines, top, bot).join(" "));
            }
        }
        for pair in rules.windows(2).rev() {
            let (top, bot) = (pair[0], pair[1]);
            if bot > top + 1 && bot - top <= 40 && !is_background_task_bar(&lines[top + 1..bot]) {
                return Some(extract_box_inner(lines, top, bot).join(" "));
            }
        }
    }
    // Single bottom prompt marker fallback (`❯ ...` / `› ...`) inside last 6 lines.
    let prompt_scan = limit.saturating_sub(6);
    for l in &lines[prompt_scan..] {
        let trimmed = l.trim();
        if let Some(rest) = trimmed
            .strip_prefix("❯")
            .or_else(|| trimmed.strip_prefix("›"))
        {
            return Some(rest.trim().to_string());
        }
    }
    None
}

fn strip_prompt_chrome(line: &str) -> String {
    let mut s = line.trim();
    for border in ['│', '┃', '║'] {
        s = s.trim_start_matches(border).trim_end_matches(border).trim();
    }
    for marker in ["❯", "›", ">"] {
        if let Some(rest) = s.strip_prefix(marker) {
            s = rest.trim();
            break;
        }
    }
    s.to_string()
}

fn is_placeholder_draft(text: &str) -> bool {
    let lower = text.trim().to_ascii_lowercase();
    lower.is_empty()
        || lower.starts_with("try \"")
        || lower.starts_with("ask anything")
        || lower.starts_with("type your message")
        || lower.starts_with("send a message")
        || lower.starts_with("write a message")
        || lower == "auto mode: edits & safe commands auto-approved (shift+tab to cycle)"
        || lower == "? for shortcuts"
}

pub fn is_paste_pill(text: &str) -> bool {
    let lower = text.trim().to_ascii_lowercase();
    lower.contains("[pasted ~")
        || lower.contains("[pasted content")
        || lower.contains("[pasted text")
}

pub fn box_has_unsent_draft(lines: &[String]) -> bool {
    input_box_text(lines).is_some_and(|t| !is_placeholder_draft(&t))
}

pub fn submit_still_pending(lines: &[String], expected_text: &str) -> Option<bool> {
    let box_txt = input_box_text(lines)?;
    let box_compact: String = strip_pasted_content_tags(&box_txt)
        .chars()
        .filter(|c| !c.is_whitespace())
        .collect();
    if box_compact.is_empty() || is_placeholder_draft(&box_txt) {
        return Some(false);
    }
    if is_paste_pill(&box_txt) {
        return Some(true);
    }
    let tail = prompt_tail(expected_text);
    if tail.is_empty() {
        return Some(false);
    }
    let needle_len = tail.chars().count().min(20);
    let needle: String = tail
        .chars()
        .skip(tail.chars().count().saturating_sub(needle_len))
        .collect();
    Some(tail_matches(&box_compact, &tail) || box_compact.contains(&needle))
}

/// Splits a UTF-8 PTY write payload into valid UTF-8 chunks bounded by `max_bytes`.
pub fn split_payload_chunks(payload: &str, max_bytes: usize) -> Vec<&str> {
    if payload.is_empty() {
        return Vec::new();
    }
    let max_b = max_bytes.max(64);
    if payload.len() <= max_b {
        return vec![payload];
    }
    let mut chunks = Vec::new();
    let mut start = 0;
    while start < payload.len() {
        let target = (start + max_b).min(payload.len());
        let mut end = target;
        while end > start && !payload.is_char_boundary(end) {
            end -= 1;
        }
        if end == start {
            end = payload.ceil_char_boundary(start + 1);
        }
        chunks.push(&payload[start..end]);
        start = end;
    }
    chunks
}

/// Scales post-paste settle wait proportionally to payload size while keeping fast test timings low.
pub fn scaled_submit_settle_ms(base_ms: u64, payload_bytes: usize, pastes: usize) -> u64 {
    if base_ms < 50 {
        return base_ms;
    }
    let kb_bonus = ((payload_bytes / 1024) as u64).saturating_mul(25).min(2_500);
    let chunk_bonus = ((pastes.saturating_sub(1)) as u64)
        .saturating_mul(40)
        .min(800);
    base_ms.saturating_add(kb_bonus).saturating_add(chunk_bonus)
}

pub fn opencode_screen_ready_in_tail(raw: &str) -> bool {
    let start = raw.ceil_char_boundary(raw.len().saturating_sub(4096));
    let newest = raw[start..].rsplit("\x1b[2J").next().unwrap_or_default();
    let norm = normalize_match_text(&strip_ansi(newest));
    norm.contains("ask anything") || norm.contains("ctrl+p cmd")
}

pub fn codex_screen_still_loading(lines: &[String]) -> bool {
    let has_prompt = lines.iter().any(|l| {
        let t = l.trim();
        t.starts_with('›') || t.starts_with('❯')
    });
    if has_prompt {
        return false;
    }
    lines.iter().any(|l| {
        let lower = l.to_ascii_lowercase();
        lower.contains("openai codex") && lower.contains("loading")
    })
}

pub fn strip_ansi(raw: &str) -> String {
    let mut out = String::with_capacity(raw.len());
    let mut chars = raw.chars().peekable();
    while let Some(c) = chars.next() {
        if c == '\x1b' {
            if matches!(chars.peek(), Some('[')) {
                chars.next();
                for n in chars.by_ref() {
                    if n.is_ascii_alphabetic() || n == '~' {
                        break;
                    }
                }
            } else if matches!(chars.peek(), Some(']')) {
                chars.next();
                while let Some(n) = chars.next() {
                    if n == '\x07' {
                        break;
                    }
                    if n == '\x1b' && matches!(chars.peek(), Some('\\')) {
                        chars.next();
                        break;
                    }
                }
            }
            continue;
        }
        if c == '\r' {
            continue;
        }
        out.push(c);
    }
    out
}

// Fold typographic quotes/apostrophes to ASCII, lowercase, and collapse
// whitespace. Tolerant of ANSI splits and smart quotes in TUI redraws.
fn normalize_match_text(text: &str) -> String {
    let lowered = text.to_lowercase();
    let mut folded = String::with_capacity(lowered.len());
    for c in lowered.chars() {
        match c {
            '\u{2018}' | '\u{2019}' | '\u{201b}' | '\u{02bc}' | '\u{00b4}' => folded.push('\''),
            '\u{201c}' | '\u{201d}' | '\u{201e}' => folded.push('"'),
            c if c.is_whitespace() => folded.push(' '),
            c => folded.push(c),
        }
    }
    folded.split_whitespace().collect::<Vec<&str>>().join(" ")
}

/// Detect opencode's "You've used today's free messages. They reset at 3:45 AM."
/// notice in the newest PTY screen. Returns the reset time exactly as printed by
/// the CLI (never hard-coded), or an empty string if the notice matched without a
/// readable time. Mirrors `codex_hook_review_in_tail`: only the newest screen is
/// inspected, so a cleared/redrawn TUI does not re-trigger the signal.
pub fn credit_exhausted_in_tail(raw: &str) -> Option<String> {
    let start = raw.ceil_char_boundary(raw.len().saturating_sub(8192));
    let newest = raw[start..].rsplit("\x1b[2J").next().unwrap_or_default();
    let norm = normalize_match_text(&strip_ansi(newest));
    md_providers::credit_exhausted_in_normalized_text(&norm)
}

pub fn codex_hook_review_on_screen(text: &str) -> bool {
    let lower = text.to_ascii_lowercase();
    (lower.contains("hooks need review")
        && (lower.contains("trust all and continue")
            || lower.contains("continue without trusting")))
        || ((lower.contains("hook needs review before it can run")
            || lower.contains("hooks need review before they can run"))
            && (lower.contains("new hook") || lower.contains("review required")))
}

pub fn codex_hook_review_in_tail(raw: &str) -> bool {
    let start = raw.ceil_char_boundary(raw.len().saturating_sub(4096));
    let newest = raw[start..].rsplit("\x1b[2J").next().unwrap_or_default();
    codex_hook_review_on_screen(&strip_ansi(newest))
}

pub(crate) fn workspace_trust_on_screen(lines: &[String]) -> bool {
    // The trust text can stay in the viewport above Agy's live composer.
    let active = lines
        .iter()
        .rev()
        .take_while(|line| !is_box_rule(line))
        .filter(|line| !line.trim().is_empty())
        .take(ASK_ROWS);
    active
        .map(|line| line.trim())
        .any(|line| line == "> Yes, I trust this folder" || line == "Yes, I trust this folder")
}

pub(crate) fn antigravity_composer_ready(lines: &[String]) -> bool {
    input_box_text(lines).is_some()
        && lines.iter().rev().filter(|line| !line.trim().is_empty()).take(4)
            .any(|line| line.trim().starts_with("? for shortcuts"))
}

pub fn prompt_on_screen(lines: &[String]) -> bool {
    if workspace_trust_on_screen(lines) || codex_hook_review_on_screen(&lines.join("\n")) {
        return true;
    }
    let last_rule = lines.iter().rposition(|l| is_box_rule(l));
    let slice = match last_rule {
        Some(idx) if idx + 1 < lines.len() => &lines[idx + 1..],
        _ => lines,
    };
    let tail: Vec<&str> = slice
        .iter()
        .map(String::as_str)
        .filter(|l| !l.trim().is_empty())
        .rev()
        .take(ASK_ROWS)
        .collect();
    tail.iter().any(|l| {
        let lower = l.to_ascii_lowercase();
        (lower.contains("do you want to") && l.contains('?'))
            || lower.contains("enter to select")
            || lower.contains("enter to confirm")
            || lower.contains("enter to continue")
            || lower.contains("enter to choose")
            || lower.contains("esc to cancel")
            || lower.contains("escape to cancel")
            || lower.contains("would you like to run")
            || lower.contains("would you like to make")
            || lower.contains("would you like to apply")
            || lower.contains("would you like to allow")
            || lower.contains("allow command?")
            || lower.contains("press enter to confirm or esc to cancel")
            || lower.contains("yes, proceed")
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn antigravity_trust_is_only_active_until_the_composer_appears() {
        let mut lines = [
            "Do you trust the contents of this project?",
            "> Yes, I trust this folder",
            "  No, exit",
            "↑/↓ Navigate · enter Confirm",
        ].map(str::to_string).to_vec();
        assert!(prompt_on_screen(&lines));
        assert!(!antigravity_composer_ready(&lines));

        lines.extend([
            "──────────────────────────────",
            "> Auto mode: edits & safe commands auto-approved (shift+tab to cycle)",
            "──────────────────────────────",
            "? for shortcuts",
        ].map(str::to_string));
        assert!(!prompt_on_screen(&lines));
        assert!(antigravity_composer_ready(&lines));
        assert!(!box_has_unsent_draft(&lines));
        lines[5] = "> Save this unsent draft".into();
        assert!(box_has_unsent_draft(&lines));
    }

    #[test]
    fn antigravity_background_task_bar_below_composer_is_not_treated_as_draft() {
        let mut lines = [
            "──────────────────────────────",
            "> ",
            "──────────────────────────────",
            "  ● [11:56:47] 1m timer running",
            "──────────────────────────────",
            "? for shortcuts   auto · Gemini 4 Hydrogen · high · 1 task(s) · /tasks",
        ]
        .map(str::to_string)
        .to_vec();
        assert_eq!(input_box_text(&lines).as_deref(), Some(""));
        assert!(!box_has_unsent_draft(&lines));

        lines[1] = "> Check inbox later".into();
        assert_eq!(input_box_text(&lines).as_deref(), Some("Check inbox later"));
        assert!(box_has_unsent_draft(&lines));
    }

    #[test]
    fn codex_hook_review_dialogs_are_approval_prompts() {
        let startup = "Hooks need review
7 hooks are new or changed.
2. Trust all and continue
3. Continue without trusting";
        let details = "PreToolUse hooks
1 hook needs review before it can run.
Trust  New hook - review required";
        for screen in [startup, details] {
            assert!(prompt_on_screen(
                &screen.lines().map(str::to_string).collect::<Vec<_>>()
            ));
            assert!(codex_hook_review_in_tail(&format!("\x1b[2J{screen}")));
            assert!(!codex_hook_review_in_tail(&format!(
                "{screen}\x1b[2J› Ready"
            )));
        }
        assert!(!codex_hook_review_on_screen(
            "Hooks need review in the project documentation."
        ));
    }

    #[test]
    fn screen_parsers_detect_box_text_and_approval_prompts() {
        let lines = vec![
            "╭──────────────────────────────────╮".to_string(),
            "│ ❯ check git status               │".to_string(),
            "╰──────────────────────────────────╯".to_string(),
            "  Do you want to run git status?".to_string(),
            "  Enter to confirm or Esc to cancel".to_string(),
        ];
        assert_eq!(input_box_text(&lines).as_deref(), Some("check git status"));
        assert_eq!(submit_still_pending(&lines, "check git status"), Some(true));
        assert!(box_has_unsent_draft(&lines));
        assert!(prompt_on_screen(&lines));
    }

    #[test]
    fn slash_detection_and_provider_encoding_match_reference() {
        assert!(is_slash_command("/compact"));
        assert!(is_slash_command("/compact keep auth"));
        assert!(!is_slash_command("/tmp/notes.txt"));
        assert!(!is_slash_command("line1\n/compact"));
        assert!(command_proof_events("/compact").contains(&"SessionStart"));
        assert!(command_proof_events("/compact").contains(&"PreCompact"));

        let claude = submit_encoding_for("claude", "a\nb\nc\nd");
        assert_eq!(claude.key, "\x1b[13u");
        assert!(claude.bracketed);
        assert_eq!(claude.pastes, 2);

        let codex = submit_encoding_for("codex", "hello");
        assert_eq!(codex.key, "\r");
        assert!(codex.bracketed);
        assert_eq!(codex.pastes, 1);

        let agy = submit_encoding_for("antigravity", "/clear");
        assert_eq!(agy.payload, "/clear ");
        assert!(agy.slash);
        let agy_multiline = submit_encoding_for("antigravity", "first line\nsecond line");
        assert_eq!(agy_multiline.payload, "\x1b[200~first line\nsecond line\x1b[201~");
        assert!(agy_multiline.bracketed);

        let oc_slash = submit_encoding_for("opencode", "/compact");
        assert!(oc_slash.bracketed);
        assert!(oc_slash.slash);
        assert_eq!(oc_slash.key, "\r");
    }

    #[test]
    fn credit_exhausted_in_tail_matches_opencode_wording() {
        let plain = "older screen\x1b[2JYou've used today's free messages. They reset at 3:45 AM.";
        assert_eq!(credit_exhausted_in_tail(plain).as_deref(), Some("3:45 am"));
        let smart = "\x1b[2JYou\u{2019}ve used today\u{2019}s free  messages.\r\nThey reset at 7:05 PM.";
        assert_eq!(credit_exhausted_in_tail(smart).as_deref(), Some("7:05 pm"));
        let limit_reached = "\x1b[2JAI_APICallError: Free usage limit reached. Free models work in OpenCode.";
        assert_eq!(credit_exhausted_in_tail(limit_reached).as_deref(), Some(""));
        let md_limits_false_pos = "\x1b[2J$ md-limits\nusage limit: 0/100\nBeam Free · ctrl+p cmd";
        assert_eq!(credit_exhausted_in_tail(md_limits_false_pos), None);
        assert_eq!(credit_exhausted_in_tail("nothing about credits here"), None);
    }

    #[test]
    fn opencode_screen_ready_detects_prompt_and_footer() {
        assert!(!opencode_screen_ready_in_tail("\x1b[?25lGi=31337,s=1,v=1"));
        assert!(opencode_screen_ready_in_tail(
            "\x1b[2JOpenCode\nAsk anything... \"Fix a TODO\"\nBeam Free · ctrl+p cmd"
        ));
    }

    #[test]
    fn supports_large_multiline_box_paste_pills_and_utf8_chunk_scaling() {
        let mut tall_box = vec!["╭────────────────────────╮".to_string()];
        for i in 0..20 {
            tall_box.push(format!("│ line {i} content         │"));
        }
        tall_box.push("╰────────────────────────╯".to_string());
        let extracted = input_box_text(&tall_box).expect("20-row input box must be parsed");
        assert!(extracted.contains("line 0 content"));
        assert!(extracted.contains("line 19 content"));

        let pill_box = vec![
            "╭────────────────────────╮".to_string(),
            "│ ❯ [Pasted ~45 lines]   │".to_string(),
            "╰────────────────────────╯".to_string(),
        ];
        assert_eq!(
            submit_still_pending(&pill_box, &"long line\n".repeat(45)),
            Some(true),
            "collapsed paste pill must count as pending until box clears"
        );

        let multi = "αβγ".repeat(500);
        let chunks = split_payload_chunks(&multi, 256);
        assert!(chunks.len() > 4);
        assert_eq!(chunks.concat(), multi);

        assert_eq!(scaled_submit_settle_ms(10, 50_000, 10), 10);
        assert!(scaled_submit_settle_ms(240, 20_480, 4) > 240);
    }
}
