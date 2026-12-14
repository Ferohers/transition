//! Minimal stateful VT100/ANSI screen buffer for headless PTY screen inspection.
//!
//! Feeds incrementally from the PTY reader thread so `PtyManager::screen_lines`
//! reflects the current rendered `(cols, rows)` terminal viewport in memory without
//! requiring a browser/xterm.js `terminal:probe` round-trip.

use std::fmt::Write as _;

#[derive(Debug, Clone)]
struct ScreenGrid {
    cols: usize,
    rows: usize,
    cells: Vec<char>,
    row: usize,
    col: usize,
    saved: (usize, usize),
    scroll_top: usize,
    scroll_bottom: usize,
    pending_wrap: bool,
}

impl ScreenGrid {
    fn new(cols: u16, rows: u16) -> Self {
        let c = cols.max(1) as usize;
        let r = rows.max(1) as usize;
        Self {
            cols: c,
            rows: r,
            cells: vec![' '; c * r],
            row: 0,
            col: 0,
            saved: (0, 0),
            scroll_top: 0,
            scroll_bottom: r.saturating_sub(1),
            pending_wrap: false,
        }
    }

    fn resize(&mut self, new_cols: u16, new_rows: u16) {
        let nc = new_cols.max(1) as usize;
        let nr = new_rows.max(1) as usize;
        if nc == self.cols && nr == self.rows {
            return;
        }
        let mut next = vec![' '; nc * nr];
        let copy_rows = self.rows.min(nr);
        let copy_cols = self.cols.min(nc);
        for r in 0..copy_rows {
            for c in 0..copy_cols {
                next[r * nc + c] = self.cells[r * self.cols + c];
            }
        }
        self.cols = nc;
        self.rows = nr;
        self.cells = next;
        self.row = self.row.min(nr - 1);
        self.col = self.col.min(nc - 1);
        self.saved = (self.saved.0.min(nr - 1), self.saved.1.min(nc - 1));
        self.scroll_top = 0;
        self.scroll_bottom = nr - 1;
        self.pending_wrap = false;
    }

    fn clear_all(&mut self) {
        self.cells.fill(' ');
        self.pending_wrap = false;
    }

    fn set_cursor(&mut self, r: usize, c: usize) {
        self.row = r.min(self.rows.saturating_sub(1));
        self.col = c.min(self.cols.saturating_sub(1));
        self.pending_wrap = false;
    }

    fn scroll_up_region(&mut self, top: usize, bottom: usize, count: usize) {
        if top > bottom || bottom >= self.rows || count == 0 {
            return;
        }
        let span = bottom - top + 1;
        let shift = count.min(span);
        for r in top..(bottom + 1 - shift) {
            let dst = r * self.cols;
            let src = (r + shift) * self.cols;
            self.cells.copy_within(src..src + self.cols, dst);
        }
        for r in (bottom + 1 - shift)..=bottom {
            let start = r * self.cols;
            self.cells[start..start + self.cols].fill(' ');
        }
    }

    fn scroll_down_region(&mut self, top: usize, bottom: usize, count: usize) {
        if top > bottom || bottom >= self.rows || count == 0 {
            return;
        }
        let span = bottom - top + 1;
        let shift = count.min(span);
        for r in ((top + shift)..=bottom).rev() {
            let dst = r * self.cols;
            let src = (r - shift) * self.cols;
            self.cells.copy_within(src..src + self.cols, dst);
        }
        for r in top..(top + shift) {
            let start = r * self.cols;
            self.cells[start..start + self.cols].fill(' ');
        }
    }

    fn linefeed(&mut self) {
        self.pending_wrap = false;
        if self.row == self.scroll_bottom {
            self.scroll_up_region(self.scroll_top, self.scroll_bottom, 1);
        } else if self.row + 1 < self.rows {
            self.row += 1;
        }
    }

    fn put_char(&mut self, ch: char) {
        if self.pending_wrap {
            self.col = 0;
            self.linefeed();
        }
        if self.row < self.rows && self.col < self.cols {
            self.cells[self.row * self.cols + self.col] = ch;
        }
        if self.col + 1 >= self.cols {
            self.pending_wrap = true;
        } else {
            self.col += 1;
        }
    }

    fn erase_in_line(&mut self, mode: usize) {
        let start = self.row * self.cols;
        match mode {
            1 => {
                let end = (start + self.col + 1).min(start + self.cols);
                self.cells[start..end].fill(' ');
            }
            2 => {
                self.cells[start..start + self.cols].fill(' ');
            }
            _ => {
                let from = (start + self.col).min(start + self.cols);
                self.cells[from..start + self.cols].fill(' ');
            }
        }
    }

    fn erase_in_display(&mut self, mode: usize) {
        match mode {
            1 => {
                let end = (self.row * self.cols + self.col + 1).min(self.cells.len());
                self.cells[..end].fill(' ');
            }
            2 | 3 => self.clear_all(),
            _ => {
                let from = (self.row * self.cols + self.col).min(self.cells.len());
                self.cells[from..].fill(' ');
            }
        }
    }

    fn lines(&self) -> Vec<String> {
        let mut out = Vec::with_capacity(self.rows);
        for r in 0..self.rows {
            let start = r * self.cols;
            let row_str: String = self.cells[start..start + self.cols].iter().collect();
            out.push(row_str.trim_end().to_string());
        }
        out
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
enum ParseState {
    Ground,
    Esc,
    EscIgnoreOne,
    Csi,
    Osc,
    OscEsc,
    StString,
    StStringEsc,
}

/// Incremental VT100/ANSI screen state tracking primary and alternate buffers.
#[derive(Debug, Clone)]
pub struct VtScreen {
    primary: ScreenGrid,
    alt: ScreenGrid,
    in_alt: bool,
    mouse_protocol: Option<usize>,
    mouse_encoding: Option<usize>,
    state: ParseState,
    csi_buf: String,
}

impl VtScreen {
    pub fn new(cols: u16, rows: u16) -> Self {
        Self {
            primary: ScreenGrid::new(cols, rows),
            alt: ScreenGrid::new(cols, rows),
            in_alt: false,
            mouse_protocol: None,
            mouse_encoding: None,
            state: ParseState::Ground,
            csi_buf: String::new(),
        }
    }

    pub fn resize(&mut self, cols: u16, rows: u16) {
        self.primary.resize(cols, rows);
        self.alt.resize(cols, rows);
    }

    pub fn in_alt_screen(&self) -> bool {
        self.in_alt
    }

    /// Rebuilds the visible alternate buffer without replaying old cursor
    /// deltas against a new grid. The application supplies styling on redraw.
    pub(crate) fn alternate_replay(&self) -> Option<(u16, u16, String)> {
        if !self.in_alt {
            return None;
        }
        let grid = self.active();
        let mut frame = String::from("\x1b[?1049h\x1b[0m\x1b[2J");
        for (idx, line) in grid.lines().iter().enumerate().filter(|(_, line)| !line.is_empty()) {
            let _ = write!(frame, "\x1b[{};1H{line}", idx + 1);
        }
        let _ = write!(frame, "\x1b[{};{}H", grid.row + 1, grid.col + 1);
        Some((grid.cols as u16, grid.rows as u16, frame))
    }

    pub(crate) fn mouse_replay_prefix(&self) -> String {
        match (self.mouse_protocol, self.mouse_encoding) {
            (Some(protocol), Some(encoding)) => format!("\x1b[?{protocol};{encoding}h"),
            (Some(mode), None) | (None, Some(mode)) => format!("\x1b[?{mode}h"),
            (None, None) => String::new(),
        }
    }

    pub fn lines(&self) -> Vec<String> {
        self.active().lines()
    }

    fn active(&self) -> &ScreenGrid {
        if self.in_alt { &self.alt } else { &self.primary }
    }

    fn active_mut(&mut self) -> &mut ScreenGrid {
        if self.in_alt {
            &mut self.alt
        } else {
            &mut self.primary
        }
    }

    /// Feeds decoded UTF-8 terminal output into the stateful screen grid.
    pub fn feed(&mut self, data: &str) {
        for ch in data.chars() {
            match self.state {
                ParseState::Ground => match ch {
                    '\x1b' => self.state = ParseState::Esc,
                    '\r' => {
                        let g = self.active_mut();
                        g.col = 0;
                        g.pending_wrap = false;
                    }
                    '\n' | '\x0b' | '\x0c' => self.active_mut().linefeed(),
                    '\x08' => {
                        let g = self.active_mut();
                        g.col = g.col.saturating_sub(1);
                        g.pending_wrap = false;
                    }
                    '\t' => {
                        let g = self.active_mut();
                        let next_tab = ((g.col / 8) + 1) * 8;
                        g.col = next_tab.min(g.cols.saturating_sub(1));
                        g.pending_wrap = false;
                    }
                    c if !c.is_control() => self.active_mut().put_char(c),
                    _ => {}
                },
                ParseState::Esc => match ch {
                    '[' => {
                        self.csi_buf.clear();
                        self.state = ParseState::Csi;
                    }
                    ']' => self.state = ParseState::Osc,
                    'P' | '_' | '^' | 'X' => self.state = ParseState::StString,
                    '(' | ')' | '*' | '+' | '#' | '%' => self.state = ParseState::EscIgnoreOne,
                    '7' => {
                        let g = self.active_mut();
                        g.saved = (g.row, g.col);
                        self.state = ParseState::Ground;
                    }
                    '8' => {
                        let g = self.active_mut();
                        g.set_cursor(g.saved.0, g.saved.1);
                        self.state = ParseState::Ground;
                    }
                    'M' => {
                        let g = self.active_mut();
                        if g.row == g.scroll_top {
                            g.scroll_down_region(g.scroll_top, g.scroll_bottom, 1);
                        } else {
                            g.row = g.row.saturating_sub(1);
                        }
                        self.state = ParseState::Ground;
                    }
                    'D' => {
                        self.active_mut().linefeed();
                        self.state = ParseState::Ground;
                    }
                    'E' => {
                        let g = self.active_mut();
                        g.col = 0;
                        g.linefeed();
                        self.state = ParseState::Ground;
                    }
                    'c' => {
                        let (c, r) = (self.primary.cols as u16, self.primary.rows as u16);
                        *self = Self::new(c, r);
                    }
                    _ => self.state = ParseState::Ground,
                },
                ParseState::EscIgnoreOne => {
                    self.state = ParseState::Ground;
                }
                ParseState::Osc => match ch {
                    '\x07' => self.state = ParseState::Ground,
                    '\x1b' => self.state = ParseState::OscEsc,
                    _ => {}
                },
                ParseState::OscEsc => {
                    self.state = if ch == '\\' {
                        ParseState::Ground
                    } else if ch == '\x1b' {
                        ParseState::OscEsc
                    } else {
                        ParseState::Osc
                    };
                }
                ParseState::StString => {
                    if ch == '\x1b' {
                        self.state = ParseState::StStringEsc;
                    }
                }
                ParseState::StStringEsc => {
                    self.state = if ch == '\\' {
                        ParseState::Ground
                    } else if ch == '\x1b' {
                        ParseState::StStringEsc
                    } else {
                        ParseState::StString
                    };
                }
                ParseState::Csi => {
                    if ('\x40'..='\x7e').contains(&ch) {
                        let seq = std::mem::take(&mut self.csi_buf);
                        self.dispatch_csi(&seq, ch);
                        self.state = ParseState::Ground;
                    } else if self.csi_buf.len() < 128 {
                        self.csi_buf.push(ch);
                    }
                }
            }
        }
    }

    fn dispatch_csi(&mut self, seq: &str, final_ch: char) {
        if let Some(rest) = seq.strip_prefix('?') {
            let params: Vec<usize> = rest
                .split(';')
                .filter_map(|p| p.parse::<usize>().ok())
                .collect();
            let enable = final_ch == 'h';
            let disable = final_ch == 'l';
            if enable || disable {
                for p in params {
                    match p {
                        9 | 1000 | 1002 | 1003 => self.mouse_protocol = enable.then_some(p),
                        1006 | 1016 => self.mouse_encoding = enable.then_some(p),
                        1049 => {
                            if enable {
                                self.primary.saved = (self.primary.row, self.primary.col);
                                self.in_alt = true;
                                self.alt.clear_all();
                                self.alt.set_cursor(0, 0);
                            } else {
                                self.in_alt = false;
                                self.primary.set_cursor(self.primary.saved.0, self.primary.saved.1);
                            }
                        }
                        1047 | 47 => {
                            self.in_alt = enable;
                            if enable {
                                self.alt.clear_all();
                                self.alt.set_cursor(0, 0);
                            }
                        }
                        _ => {}
                    }
                }
            }
            return;
        }

        // Ignore private/intermediate `>` / `<` / `=` prefixes cleanly.
        if seq.starts_with(['>', '<', '=', '!']) {
            return;
        }

        let parse_param = |idx: usize, default: usize| -> usize {
            seq.split(';')
                .nth(idx)
                .and_then(|s| s.trim_matches(|c: char| !c.is_ascii_digit()).parse::<usize>().ok())
                .filter(|&v| v > 0)
                .unwrap_or(default)
        };
        let parse_zero_param = |idx: usize| -> usize {
            seq.split(';')
                .nth(idx)
                .and_then(|s| s.trim_matches(|c: char| !c.is_ascii_digit()).parse::<usize>().ok())
                .unwrap_or(0)
        };

        let g = self.active_mut();
        match final_ch {
            'H' | 'f' => {
                let row = parse_param(0, 1).saturating_sub(1);
                let col = parse_param(1, 1).saturating_sub(1);
                g.set_cursor(row, col);
            }
            'A' => {
                let n = parse_param(0, 1);
                let target = g.row.saturating_sub(n);
                g.set_cursor(target, g.col);
            }
            'B' => {
                let n = parse_param(0, 1);
                g.set_cursor(g.row.saturating_add(n), g.col);
            }
            'C' => {
                let n = parse_param(0, 1);
                g.set_cursor(g.row, g.col.saturating_add(n));
            }
            'D' => {
                let n = parse_param(0, 1);
                let target = g.col.saturating_sub(n);
                g.set_cursor(g.row, target);
            }
            'E' => {
                let n = parse_param(0, 1);
                g.set_cursor(g.row.saturating_add(n), 0);
            }
            'F' => {
                let n = parse_param(0, 1);
                g.set_cursor(g.row.saturating_sub(n), 0);
            }
            'G' => {
                let col = parse_param(0, 1).saturating_sub(1);
                g.set_cursor(g.row, col);
            }
            'd' => {
                let row = parse_param(0, 1).saturating_sub(1);
                g.set_cursor(row, g.col);
            }
            'J' => g.erase_in_display(parse_zero_param(0)),
            'K' => g.erase_in_line(parse_zero_param(0)),
            'X' => {
                let n = parse_param(0, 1);
                let row_start = g.row * g.cols;
                let from = (row_start + g.col).min(row_start + g.cols);
                let to = (from + n).min(row_start + g.cols);
                g.cells[from..to].fill(' ');
            }
            'P' => {
                let n = parse_param(0, 1);
                let row_start = g.row * g.cols;
                let cur = row_start + g.col;
                let row_end = row_start + g.cols;
                let shift = n.min(row_end - cur);
                if shift > 0 {
                    g.cells.copy_within(cur + shift..row_end, cur);
                    g.cells[row_end - shift..row_end].fill(' ');
                }
            }
            'L' => {
                let n = parse_param(0, 1);
                if g.row >= g.scroll_top && g.row <= g.scroll_bottom {
                    g.scroll_down_region(g.row, g.scroll_bottom, n);
                }
            }
            'M' => {
                let n = parse_param(0, 1);
                if g.row >= g.scroll_top && g.row <= g.scroll_bottom {
                    g.scroll_up_region(g.row, g.scroll_bottom, n);
                }
            }
            'S' => {
                let n = parse_param(0, 1);
                g.scroll_up_region(g.scroll_top, g.scroll_bottom, n);
            }
            'T' => {
                let n = parse_param(0, 1);
                g.scroll_down_region(g.scroll_top, g.scroll_bottom, n);
            }
            'r' => {
                let top = parse_param(0, 1).saturating_sub(1).min(g.rows.saturating_sub(1));
                let bot = parse_param(1, g.rows).saturating_sub(1).min(g.rows.saturating_sub(1));
                if top < bot {
                    g.scroll_top = top;
                    g.scroll_bottom = bot;
                } else {
                    g.scroll_top = 0;
                    g.scroll_bottom = g.rows.saturating_sub(1);
                }
                g.set_cursor(0, 0);
            }
            's' => g.saved = (g.row, g.col),
            'u' => g.set_cursor(g.saved.0, g.saved.1),
            _ => {}
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::screen::input_box_text;

    #[test]
    fn alternate_replay_rebuilds_the_current_grid_without_old_cells() {
        let mut vt = VtScreen::new(20, 4);
        assert!(vt.alternate_replay().is_none());
        vt.feed("\x1b[?1049h\x1b[1;1Hold footer 217\x1b[2J\x1b[2;3HCurrent");
        vt.resize(12, 3);
        let (cols, rows, frame) = vt.alternate_replay().unwrap();
        assert!(!frame.contains("217"));
        let mut viewer = VtScreen::new(cols, rows);
        viewer.feed(&frame);
        assert_eq!(viewer.lines(), vt.lines());
        assert_eq!((viewer.active().row, viewer.active().col), (vt.active().row, vt.active().col));
    }

    #[test]
    fn mouse_tracking_survives_truncated_replay_and_respects_mode_changes() {
        let mut vt = VtScreen::new(96, 29);
        let mut tail = String::new();
        for chunk in ["\x1b[?1049h\x1b[?1000;100", "6h\x1b[?1003h", &"a".repeat(262_144)] {
            vt.feed(chunk);
            crate::tail::append_tail(&mut tail, chunk);
        }
        assert!(!tail.contains("1003"));
        assert_eq!(vt.mouse_replay_prefix(), "\x1b[?1003;1006h");
        vt.feed("\x1b[?1003;1006l\x1b[?1049l");
        assert!(vt.mouse_replay_prefix().is_empty());
    }

    #[test]
    fn renders_cursor_positioned_prompt_box_and_alt_screen_across_chunks() {
        let mut vt = VtScreen::new(60, 10);
        vt.feed("primary shell\r\n");
        // Split alt-screen + cursor-positioned box drawing across multiple chunk boundaries.
        vt.feed("\x1b[?104");
        vt.feed("9h\x1b[6;1H╭────────────────────╮");
        vt.feed("\x1b[7;1H│ ❯ hello from vt    │");
        vt.feed("\x1b[8;1H╰────────────────────╯\x1b[7;1H");
        assert!(vt.in_alt_screen());
        let lines = vt.lines();
        assert_eq!(lines[5], "╭────────────────────╮");
        assert_eq!(lines[6], "│ ❯ hello from vt    │");
        assert_eq!(lines[7], "╰────────────────────╯");
        assert_eq!(input_box_text(&lines).as_deref(), Some("hello from vt"));

        // Overwrite line 7 with placeholder via cursor placement + erase-to-EOL.
        vt.feed("\x1b[7;1H│ ❯ Ask anything...\x1b[22G│\x1b[K");
        let cleared = vt.lines();
        assert_eq!(input_box_text(&cleared).as_deref(), Some("Ask anything..."));

        // Exiting alt-screen restores primary buffer.
        vt.feed("\x1b[?1049l");
        assert!(!vt.in_alt_screen());
        assert_eq!(vt.lines()[0], "primary shell");
    }
}
