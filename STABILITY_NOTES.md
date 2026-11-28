# Stability notes

## Backups

- The current workspace had nine agent folders with about 481 MiB of Codex packages and plugins. The inspected archive was 691 KiB and excluded those directories. The original 550 MB archive was unavailable for comparison.
- For new backups, runtime exclusions are scoped to the managed agent folders under `hive/agents`. Project files, agent skills, and inbox and outbox mail remain eligible. Copy errors now fail the operation.
- Restore validates a staged copy before replacing live files. If the server stops mid-restore, the next start rolls an interrupted restore back before opening the database.

## Codex models and hooks

- The Codex model picker reads the installed CLI's visible model catalog. The CLI chooses the default when a model is unpinned. Existing explicit selections are still honored.
- The Rust web app can read and save theme settings. It has no backend for theme generation. When porting that backend, use the same Codex catalog and the chosen model's supported reasoning efforts rather than pinning an Astra release.
- Codex may ask for review when an agent first starts or when a hook definition changes. Open the agent's Terminal and review the hooks there. If the prompt is no longer visible, use `/hooks`. The app preserves review decisions for that agent across launches and holds automated input while the review is visible.

## Follow-up work

- Make editor and webhook saves atomic, and show persistence failures in the UI.
- Move the remaining blocking Git, filesystem, and poller work off the async runtime.
- Add CI for the locked Rust build and a browser reconnect test. Restore a reproducible frontend build and remove Cargo build output from Git tracking.
