# Munder Difflin — Canonical Design Language

**Read before designing or editing any UI component (`web/src/**`, `web/assets/**`, or `web/cth-web.js`).**

---

## 1. Visual Tone & Palette
Munder Difflin has a **warm editorial paper / cozy pixel-office** aesthetic — never stark white/black SaaS chrome and never raw browser form controls.

- **Surfaces:**
  - Page canvas: `var(--cth-cream-50)` (`#f7f4ee`)
  - Cards / inputs / elevated panels: `var(--cth-cream-100)` (`#fbf9f4`)
  - Subtle pills / rails / segmented track: `var(--cth-cream-200)` (`#efeae0`)
  - Sidebar / paper surface: `var(--cth-paper-100)` (`#f6f4ef`)
- **Ink & Borders:**
  - Primary text: `var(--cth-ink-900)` (`#1d1b18`)
  - Body text: `var(--cth-ink-700)` (`#3d3932`)
  - Secondary / labels / helper copy: `var(--cth-ink-500)` (`#6f6a60`)
  - Control borders: `var(--cth-ink-300)` (`#c8c2b6`)
  - Dividers: `var(--cth-ink-100)` (`#e5dfd3`)
- **Status tones (soft tinted pills, never screaming solid blocks):**
  - Success / Connected / Read-only safe: `var(--cth-status-success)`
  - Attention / Ask me / Pending: `var(--cth-status-warn)`
  - Blocked / Quota / Error: `var(--cth-status-blocked)`
- **Typography:**
  - UI copy: `var(--cth-font-ui)` (`12.5px–13.5px`, headings `16px–18px` semibold)
  - Paths, IDs, tokens, URLs, curl snippets: `var(--cth-font-mono)` (`12px`)
  - Field labels: `11px`, uppercase, `letter-spacing: 0.06em`, `var(--cth-ink-500)`

---

## 2. Controls & Components (Never Use Raw Browser Chrome)
- **On/Off toggles:** Always use the native **pill `Switch`** component (`role="switch"`, warm rounded track with sliding circular thumb), placed in the pane header's `control` slot. **Never** render a raw HTML `<input type="checkbox">` for feature toggles.
- **Integrations detail panes:** Always wrap in `PaneFrame` (classic UI) or the matching header+body layout (`web/src/screens/`):
  - Top row: category + status `Chip` badges on the left, `Switch` toggle on the right.
  - Title + single muted subtitle line (`meta`).
  - Labeled fields (`11px` uppercase label, `var(--cth-cream-100)` input with `1px solid var(--cth-ink-300)` border, `8px` radius, `34–36px` height).
  - Compact action row below each field (`Show`, `Copy`, `Regenerate`) using `Btn` (`size="sm"`).
  - Concise helper line (`12px`, `var(--cth-ink-500)`) under fields.
- **Buttons:** Use `Btn` (`secondary` default with warm border, `primary` solid `var(--cth-ink-900)` only for the single primary action, `ghost` for destructive/quiet actions).

---

## 3. Notifications & Toasts (Strictly Max 1 Line)
- **Single source of truth:** All in-app alerts go through `ProToastHost` (`proToast` / `showToast`) — never mount ad-hoc fixed corner divs in `cth-web.js`.
- **Max 1 line:** Every toast MUST fit on a **single horizontal line** (`white-space: nowrap; overflow: hidden; text-overflow: ellipsis`). Do **not** pass `wrap: true` and do **not** concatenate full message bodies onto titles.
- **Deduplicate:** Always pass a stable `dedupeKey` (e.g. `quota:<agentId>`, `login-blockers`, `approval:<agentId>`) so repeated backend events update the existing toast instead of stacking duplicates.
- **Action target:** Blocker and quota toasts carry one concise action link (`Ask me` or `Capabilities`) that navigates straight to **Inbox → Ask me** (or Capabilities for sign-in).

---

## 4. Office Floor & Wall Overlays
- Wall overlays (like the `OC` / `AG` quota sticky notes) scale proportionally with `--fb-w` / `--fb-h`, sit centered inside their bulletin board frames, look pinned to the wall, and render blank paper when usage is `0%` or unavailable.
