# Duman Office engineering entry point

**Read the [full engineering contract](rust-transition/AGENTS.md) before editing any file**, including files at the repository root. The Rust workspace is in [rust-transition/](rust-transition/).

## Preserve the handoff

Office runs the work. `god` plans, delegates and reviews it. Each active card has one owner. A resident or temporary worker executes only its assignment. A retry must preserve the identity of the original request. A new assignment must prevent the old one from completing it.

Before changing behavior, trace one real path from the request through the Rust owner, persisted state and delivery to the response the user sees. Locate its existing test. Extend that path and reproduce the failure before fixing it. Check what happens on a repeated request, a restart and an unrelated worker's card.

| If you need to change… | Start here |
|---|---|
| Coordination, ownership or recovery | [How a card moves through Office](rust-transition/AGENTS.md#how-a-card-moves-through-office) and [system map](rust-transition/docs/architecture/SYSTEM_MAP.md) |
| What live agents learn | [Instruction sources](rust-transition/AGENTS.md#where-instructions-belong). Office generates its own protocol and commands. Project instructions alone do not reach every agent. |
| A stalled or disputed handoff | [Recovery guide](rust-transition/docs/architecture/RUNBOOK.md#trace-a-handoff-before-retrying-it) |
| A release or push | [Verification and delivery](rust-transition/AGENTS.md#verification-and-delivery) |

## Boundaries for every change

- Only OpenCode V2 (`opencode`) and Antigravity (`antigravity` or `agy`) are supported. Never restore a removed engine or silent fallback.
- Rust owns scheduling, delivery, recovery and policy. Keep provider details in `md-providers` and the existing bridges. Keep the UI and prompts free of competing queues and timers.
- Keep skills and MCPs scoped to explicit configuration. Preserve `mcpDefaults: {}`, live capability reporting, the kernel sandbox, tool and control-file guards, SSRF protection, KG path confinement, untrusted-content framing and PTY sanitization.
- Run all four verification commands in the full contract after the final edit. Local macOS Office uses a staged release and LaunchAgent. A source change alone does not update the running Office.
- Push matching trees to **both** GitHub and Azure Repos whenever publishing. GitHub Actions alone builds Office images. Never run or recommend local or VPS image builds. Servers pull published images only.
