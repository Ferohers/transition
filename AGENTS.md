# Duman Office

Read [rust-transition/AGENTS.md](rust-transition/AGENTS.md) before editing any file in this repository. It is the single engineering contract for Office, God, residents and temporary workers.

Start with [resident selection](rust-transition/AGENTS.md#resident-first-delegation-and-decision-history), [instruction sources](rust-transition/AGENTS.md#where-instructions-belong), [operational checks](rust-transition/AGENTS.md#operational-checks) or [verification and delivery](rust-transition/AGENTS.md#verification-and-delivery).

Keep orchestration in Rust. Push matching trees to GitHub and Azure together. Use the hosted Duman Office image workflow on GitHub Actions by default and the manual Azure image pipeline for explicitly requested ACR builds. Deployment hosts only pull published images.
