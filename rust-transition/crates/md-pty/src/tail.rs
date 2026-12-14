//! PTY output UTF-8 / ANSI tail-ring trimming and executable command resolution,
//! extracted from `manager.rs`.

use std::path::{Path, PathBuf};

const TAIL_MAX: usize = 262_144;

pub(crate) fn drain_valid_utf8(pending: &mut Vec<u8>) -> String {
    let mut out = String::new();
    while !pending.is_empty() {
        match std::str::from_utf8(pending) {
            Ok(s) => {
                out.push_str(s);
                pending.clear();
                break;
            }
            Err(e) => {
                let valid = e.valid_up_to();
                if valid > 0 {
                    // Safety: `valid_up_to` guarantees valid UTF-8 prefix.
                    if let Ok(prefix) = std::str::from_utf8(&pending[..valid]) {
                        out.push_str(prefix);
                    }
                    pending.drain(..valid);
                }
                if let Some(err_len) = e.error_len() {
                    out.push('\u{FFFD}');
                    pending.drain(..err_len);
                } else {
                    // Incomplete trailing UTF-8 byte sequence; wait for next read.
                    break;
                }
            }
        }
    }
    out
}

fn find_csi_or_osc_end_spanning(bytes: &[u8], cut: usize) -> Option<usize> {
    let lookback_start = cut.saturating_sub(256);
    let mut i = lookback_start;
    let mut last_esc = None;
    while i < cut {
        if bytes[i] == 0x1b {
            last_esc = Some(i);
        }
        i += 1;
    }
    let esc = last_esc?;
    let next = *bytes.get(esc + 1)?;
    if next == b'[' {
        // CSI: \x1b[ [params 0x30..=0x3f] [intermediates 0x20..=0x2f] <final 0x40..=0x7e>
        let mut p = esc + 2;
        while p < bytes.len() {
            let b = bytes[p];
            if (0x40..=0x7e).contains(&b) {
                if p >= cut {
                    return Some(p + 1);
                }
                return None;
            }
            if !((0x20..=0x3f).contains(&b)) {
                return None;
            }
            p += 1;
        }
        return Some(bytes.len());
    }
    if next == b']' {
        // OSC: terminated by BEL (\x07) or ST (\x1b\\)
        let mut p = esc + 2;
        while p < bytes.len() {
            if bytes[p] == 0x07 {
                if p >= cut {
                    return Some(p + 1);
                }
                return None;
            }
            if bytes[p] == 0x1b && bytes.get(p + 1) == Some(&b'\\') {
                if p + 1 >= cut {
                    return Some(p + 2);
                }
                return None;
            }
            p += 1;
        }
        return Some(bytes.len());
    }
    if esc + 1 >= cut {
        return Some((esc + 2).min(bytes.len()));
    }
    None
}

fn discarded_prefix_left_alt_screen(prefix: &str, kept: &str) -> bool {
    let last_enter = prefix
        .rfind("\x1b[?1049h")
        .or_else(|| prefix.rfind("\x1b[?47h"));
    let Some(enter_idx) = last_enter else {
        return false;
    };
    let last_exit = prefix
        .rfind("\x1b[?1049l")
        .or_else(|| prefix.rfind("\x1b[?47l"));
    let active_at_cut = last_exit.is_none_or(|ex| enter_idx > ex);
    active_at_cut && !kept.starts_with("\x1b[?1049h") && !kept.starts_with("\x1b[?47h")
}

pub(crate) fn append_tail(tail: &mut String, chunk: &str) -> bool {
    tail.push_str(chunk);
    if tail.len() > TAIL_MAX {
        let mut cut = tail.len() - TAIL_MAX;
        while cut < tail.len() && !tail.is_char_boundary(cut) {
            cut += 1;
        }
        // Advance past any CSI / OSC / two-byte escape sequence spanning `cut`
        // so partial SGR fragments like `0;10;10m` never leak on reconnect.
        if let Some(after_seq) = find_csi_or_osc_end_spanning(tail.as_bytes(), cut) {
            cut = after_seq;
        }
        while cut < tail.len() && !tail.is_char_boundary(cut) {
            cut += 1;
        }
        let restore_alt = discarded_prefix_left_alt_screen(&tail[..cut], &tail[cut..]);
        tail.drain(..cut);
        if restore_alt {
            tail.insert_str(0, "\x1b[?1049h");
        }
        return true;
    }
    false
}

fn is_executable(path: &Path) -> bool {
    let Ok(metadata) = path.metadata() else {
        return false;
    };
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        metadata.is_file() && metadata.permissions().mode() & 0o111 != 0
    }
    #[cfg(not(unix))]
    metadata.is_file()
}

pub fn resolve_command(command: &str) -> Option<PathBuf> {
    if command.is_empty() {
        return None;
    }
    if command.contains('/') || command.contains('\\') {
        let p = Path::new(command);
        return is_executable(p).then(|| p.to_path_buf());
    }
    if !command
        .chars()
        .all(|c| c.is_ascii_alphanumeric() || matches!(c, '-' | '_' | '.'))
    {
        return None;
    }
    if let Ok(path_var) = std::env::var("PATH") {
        for dir in std::env::split_paths(&path_var) {
            let candidate = dir.join(command);
            if is_executable(&candidate) {
                return Some(candidate);
            }
        }
    }
    let extra = extra_bin_dirs(dirs::home_dir().as_deref());
    for dir in extra {
        let candidate = dir.join(command);
        if is_executable(&candidate) {
            return Some(candidate);
        }
    }
    None
}

fn extra_bin_dirs(home: Option<&std::path::Path>) -> Vec<PathBuf> {
    let mut extra = vec![
        PathBuf::from("/opt/homebrew/bin"),
        PathBuf::from("/home/linuxbrew/.linuxbrew/bin"),
        PathBuf::from("/usr/local/bin"),
        PathBuf::from("/usr/bin"),
        PathBuf::from("/bin"),
    ];
    if let Some(home) = home {
        extra.push(home.join(".local/bin"));
        extra.push(home.join(".cargo/bin"));
        extra.push(home.join(".bun/bin"));
        extra.push(home.join(".npm-global/bin"));
        extra.push(home.join(".grok/bin"));
        extra.push(home.join(".opencode/bin"));
    }
    extra
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn append_tail_never_leaks_partial_sgr_or_loses_alt_screen() {
        let mut tail = String::new();
        let pad = "a".repeat(TAIL_MAX - 5);
        tail.push_str("\x1b[?1049h\x1b[2J");
        tail.push_str(&pad);
        // Push an RGB background escape that straddles TAIL_MAX boundary.
        append_tail(&mut tail, "\x1b[48;2;0;10;10mHello TUI");
        assert!(
            !tail.starts_with("0;10;10m") && !tail.contains(";10;10mHello")
                || tail.contains("\x1b[48;2;0;10;10m"),
            "partial SGR leaked into tail prefix: {:?}",
            &tail[..tail.len().min(64)]
        );
        assert!(
            tail.starts_with("\x1b[?1049h"),
            "alt-screen header was not preserved across trim: {:?}",
            &tail[..tail.len().min(64)]
        );
        assert!(tail.ends_with("Hello TUI"));
    }

    #[test]
    fn extra_bin_dirs_include_opencode_bin() {
        let home = PathBuf::from("/tmp/example-home");
        let dirs = extra_bin_dirs(Some(&home));
        assert!(dirs.contains(&home.join(".opencode/bin")));
    }
}
