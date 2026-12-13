# Canonical Provider Documentation & Verified CLI/Protocol Facts

> **Purpose:** Single factual source of truth for **OpenCode (`opencode`)**, **OpenAI Codex (`codex`)**, **Antigravity (`agy`)**, and **Claude Code (`claude`)** so `ProviderAdapter` (`crates/md-providers`), hook bridges, MCP wiring, isolation rules, and log/session parsers rely on **observed facts** — never guesses or Claude-first assumptions.

> **Active office policy (2026-12-02):** Only OpenCode V2 and Agy are selectable or installed by the supported deployment. Agy is the app label for Google Antigravity CLI (`agy`); its provider ID is `antigravity`. Codex and Claude details below are historical adapter reference material; they are not supported office choices.
>
> **Verification Snapshot:** Recorded on `darwin/arm64` (`2026-12-01`) directly against installed binaries (`opencode 1.19.6`, `codex-cli 0.172.0`, `agy 1.5.20`), local runtime directories, and official provider documentation (`opencode.ai/docs`, `developers.openai.com/codex`, `antigravity.google/docs`, `code.claude.com/docs`).

> **OpenCode V2 office policies:** With the pinned build, `skill.use` denies
> disabled skill IDs even if OpenCode discovers them via another folder.
> The orchestrator denies `mcp.use` for all servers. These policies require
> OpenCode 2.2.3 or later. See [OpenCode policies](https://opencode.ai/docs/policies/#mcp-servers-skills-and-plugins).
>
> **Agy management vs. workspace configuration:** Agy 1.5.22's `agy mcp list`
> showed account-wide entries in a local check, even when the current directory
> had an additional workspace entry. Verify workspace tools in an agent session.

---

## 1. Quick Side-by-Side Comparison Matrix

| Capability | OpenCode (`1.19.6` verified) | Codex CLI (`0.172.0` verified) | Antigravity (`1.5.20` verified) | Claude Code (`code.claude.com/docs` *) |
|---|---|---|---|---|
| **Installed Binary** | `/opt/homebrew/bin/opencode` | `/Users/altan/.local/bin/codex` | `/Users/altan/.local/bin/agy` | Not installed locally (`*` docs-verified) |
| **Interactive TUI Launch** | `opencode [project]` (or `--standalone` / `attach <url>`) | `codex [OPTIONS] [PROMPT]` | `agy [flags]` (`-i` / `--prompt-interactive`) | `claude [prompt]` |
| **Headless / Non-Interactive** | `opencode run --format json [msg..]` | `codex exec --json [PROMPT]` (or `-` for stdin) | `agy -p "<prompt>" --output-format stream-json` | `claude -p "<prompt>" --output-format stream-json` |
| **Persistent Multi-Turn JSON Pipe** | `opencode serve` + HTTP/SSE API or `opencode acp` | `codex app-server` / `exec-server` / `queue` | `agy --input-format stream-json --output-format stream-json` | `claude -p --input-format stream-json --output-format stream-json` |
| **Primary Config File(s)** | `~/.config/opencode/opencode.json(c)` + `.opencode/` + `cli.json` | `$CODEX_HOME/config.toml` + trusted `.codex/config.toml` | `~/.gemini/antigravity-cli/settings.json` + `~/.gemini/config/mcp_config.json` + `.agents/` | `~/.claude/settings.json` + `.claude/settings(.local).json` + `.mcp.json` |
| **Process Isolation Env / Flags** | `XDG_DATA_HOME`, `XDG_CONFIG_HOME`, `OPENCODE_CONFIG`, `OPENCODE_CONFIG_CONTENT`, `OPENCODE_DB` | `CODEX_HOME` (dir must exist), `CODEX_SQLITE_HOME`, `--ignore-user-config`, `-c k=v` | `--settings <json\|path>`, `--log-file <path>`, `--add-dir` (no global home env split noted; runtime uses `~/.gemini/antigravity-cli`) | `CLAUDE_CONFIG_DIR`, `--settings`, `--setting-sources`, `--bare` |
| **Hook / Plugin Mechanism** | JS/TS plugins in `.opencode/plugins/` & `~/.config/opencode/plugins/` (V1 `server()` & V2 `setup(ctx)`) | `hooks.json` (`$CODEX_HOME/hooks.json`, trusted `.codex/hooks.json`) + inline `[hooks]` in `config.toml` | `hooks.json` (`~/.gemini/config/hooks.json`, `.agents/hooks.json`, plugin `hooks.json`) | `hooks` object in `settings.json` / `settings.local.json` |
| **Hook Payload Field Casing** | In-process JS objects (`sessionID`, `event.type`, `event.tool`) | `snake_case` JSON on `stdin` (`session_id`, `hook_event_name`, `tool_name`) | `camelCase` JSON on `stdin` (`conversationId`, `hookEventName`, `toolCall`) | `snake_case` JSON on `stdin` (+ supports `"http"` webhook handler type directly) |
| **MCP Config Format & Root Key** | JSON/JSONC `mcp.servers.<name>` (V2) or `mcp.<name>` (V1) | TOML `[mcp_servers.<name>]` in `config.toml` | JSON `"mcpServers"` in `mcp_config.json` | JSON `"mcpServers"` in `.mcp.json` / settings |
| **Resume / Session Continuation** | `-c` / `--continue`, `-s <id>` / `--session <id>`, `--fork` | `codex resume`, `codex exec resume [--last \| <ID>]` | `-c` / `--continue`, `-r` / `--conversation <id>` / `--resume <id>` | `-c` / `--continue`, `-r` / `--resume <id>` |
| **Non-Interactive Approval Safety** | `--auto` (or V2 `"permissions"` array) | `--sandbox workspace-write` + `-a never` / `--dangerously-bypass-approvals-and-sandbox` + **`--dangerously-bypass-hook-trust`** | `--mode auto` / `--dangerously-skip-permissions` + `settings.json` `"permissions"` | `--permission-mode` / `--dangerously-skip-permissions` |
| **Session / Log / DB Storage** | `$XDG_DATA_HOME/opencode/opencode.db` + `log/opencode.log` | `$CODEX_HOME/sessions/`, `rollout-*.jsonl`, `state_*.sqlite`, `logs_*.sqlite` | `~/.gemini/antigravity-cli/{brain/<id>/.system_generated/logs/transcript.jsonl, conversation_summaries.db, log/}` | `$CLAUDE_CONFIG_DIR/projects/<slug>/<session>.jsonl` |

---

## 2. OpenCode (`opencode v2.4.3` verified 2026-12-06; V1 `1.19.6` legacy notes kept where relevant)

**Binary:** `/usr/local/bin/opencode` (container `v2.4.3`) / `/opt/homebrew/bin/opencode`  
**Official Docs:** `https://opencode.ai/docs/` · **Config Schema:** `https://opencode.ai/config.json`

### A. Key Commands & Flags (Verified `opencode v2.4.3 --help`)
- **Default TUI (`opencode [flags] [<directory>]`):**
  - **IMPORTANT (V2 breaking change):** Interactive `opencode` and `opencode serve` do **NOT** accept `-m` / `--model`! Model selection for interactive/server sessions MUST come from config (`opencode.json` / `OPENCODE_CONFIG_CONTENT`, pinning both `"model"` and `"small_model"` so OpenCode doesn't fall back to its built-in free tier).
  - Supported TUI flags: `--standalone`, `--server <url>`, `--auto`, `-c`/`--continue`, `-s`/`--session <id>`, `--prompt <str>`.
  - Global flags: `--log-level <all|trace|debug|info|warn|warning|error|fatal|none>`, `--print-logs`, `--wizard`.
  - Service topology: By default OpenCode discovers/starts one shared background server for the user account; pass `--standalone` or `--server <url>` to isolate/attach, or disable globally via `opencode service set disabled true`.
- **Headless Run (`opencode run [flags] [<message...>]`):**
  - `--model, -m <provider/model#variant>` (**only `opencode run` accepts `-m`/`--model` in V2.4.3**)
  - `--format default|json` (`json` emits raw JSON events such as `step_start`, `step_finish`, `tool_use`)
  - `--agent <name>`, `--thinking`, `--auto`, `--standalone`, `--server <url>`
  - `-c, --continue`, `-s, --session <id>`, `--fork`, `-w, --worktree [=name]`, `--title <str>`, `-f, --file <str>`, `--archived`
- **Headless Server / Reload / ACP:**
  - `opencode serve [--hostname <str>] [--port <int>] [--cors <origin...>] [--service] [--stdio]`
  - `opencode reload` (reload configuration) · `opencode api` · `opencode mini` · `opencode acp`
- **Diagnostic / Data / MCP Subcommands:**
  - `opencode models`
  - `opencode session` / `opencode stats`
  - `opencode mcp {list | add [--url <url>] [--header k=v] [--env k=v] [--global] <name> [-- <cmd...>] | auth <name> | logout <name>}` (Note: no `remove` subcommand in `v2.4.3`; removal edits `mcp.servers.<name>` in `opencode.json` directly. Without `--global`, `opencode mcp add` writes to `<cwd>/.opencode/opencode.json`.)
  - `opencode plugin` · `opencode auth`
  - `opencode debug {agents|config|heap-dump|paths}`

### OpenCode V2.4.3 native delivery pilot

- With `MD_OPENCODE_NATIVE_DELIVERY=1`, standard Office OpenCode V2 launches start `opencode serve --hostname 127.0.0.1 --port 0` with a generated password. The terminal attaches to the same service using `--server` and `--session`.
- The Office actor submits `delivery: "queue"` with a stable message ID. The V2 API returns a `data` envelope. Retries with the same ID address the same inbox item. `opencode-inbox-admission` is a provider receipt for the queued message. Task results still arrive through Hive.
- The pilot uses `/prompt` for ordinary prompts and `/synthetic` for internal inbox wakes. OpenCode reports message consumption through `session.inbox.delivered`, which carries `inboxID`. See the [V2 API](https://opencode.ai/docs/api).
- Advance shows the OpenCode service count and most recent native admission alongside terminal health. The queue node reports waiting, delivering, and stuck Office requests.
- The model picker uses `opencode models --standalone` in the Office workspace. Isolated agents retain the OpenCode user's provider and model settings and load project settings from their own working directory. For a custom provider intended for the entire Office, declare it in the OpenCode user config or Office root. See [OpenCode config locations](https://opencode.ai/docs/config/#locations).


### B. Verified Local Paths & Environment Variables
Observed output of `opencode debug paths` on host:
- `data`: `/Users/altan/.local/share/opencode` (contains `opencode.db` — **588.9 MB observed**, `mcp-auth.json`, `repos/`, `shell/`, `snapshot/`, `tool-output/`)
- `log`: `/Users/altan/.local/share/opencode/log` (contains `opencode.log` — **32.7 MB observed**, previously observed >108k lines)
- `config`: `/Users/altan/.config/opencode` (`opencode.json`, `opencode.jsonc`, `cli.json`, `skills/`, `node_modules/`)
- `cache`: `/Users/altan/.cache/opencode` · `state`: `/Users/altan/.local/state/opencode` · `tmp`: `$TMPDIR/opencode`

**Isolation & Config Override Env Vars:**
- `XDG_DATA_HOME`, `XDG_CONFIG_HOME`, `XDG_STATE_HOME`, `XDG_CACHE_HOME`: relocate storage/logs/config cleanly per office.
- `OPENCODE_DB`: override SQLite DB path (resolves relative paths under data dir; supports `:memory:`).
- `OPENCODE_CONFIG`: custom config file path (between global `~/.config/opencode/` and project config).
- `OPENCODE_CONFIG_CONTENT`: inline JSON runtime config override (highest runtime precedence).
- `OPENCODE_PASSWORD` (V2) / `OPENCODE_SERVER_PASSWORD` (legacy alias): Basic auth password (`username` is fixed to `opencode` in V2).
- `OPENCODE_LOG_LEVEL`: replaces deprecated V1 `logLevel` config key.
- `OPENCODE_DISABLE_CLAUDE_CODE` / `OPENCODE_DISABLE_CLAUDE_CODE_PROMPT`: disable OpenCode's automatic fallback discovery of `CLAUDE.md` / `~/.claude/CLAUDE.md`.

**Config Precedence & V1 vs V2 Schema Notes (`/docs/config` + `/docs/migrate-v1`):**
- Precedence (low → high): remote `.well-known/opencode` → `~/.config/opencode/opencode.json(c)` → `OPENCODE_CONFIG` → ancestor/project `opencode.json(c)` → `.opencode/opencode.json(c)` → `OPENCODE_CONFIG_CONTENT` → system `/Library/Application Support/opencode` (macOS) / `/etc/opencode` (Linux) & MDM `ai.opencode.managed.plist`.
- **V1 vs V2 key mapping in `1.19.6`:** Both coexist at top level (e.g. host `~/.config/opencode/opencode.json` still uses V1 `mcp.<name>`), while native V2 schema keys (verified from `https://opencode.ai/config.json`) include:
  - `mcp.servers.<name>` with `type: "local"|"remote"`, `disabled: bool` (replaces `enabled`), `timeout: { startup, catalog, execution }` (`30_000`, `30_000`, `43_200_000` ms defaults), `protocol: "auto"|"legacy"|"2026-07-28"`, `codemode: bool` (defaults `true`; set `false` to expose direct native tools instead of `tools.<server>.<tool>`), `pool: bool`. Variable substitution uses `{env:NAME}` and `{file:path}`.
  - `plugins` (V2) / `plugin` (V1), `agents` / `agent`, `providers` / `provider`, `commands` / `command`, `permissions` (ordered array using `"shell"`, `"subagent"`, `"edit"`, `"external_directory"`) / `permission`.
  - **SQLite `opencode.db` tables observed locally:** Both V2 (`session_v2`, `session_message`, `session_part`, `event`, `event_sequence`, `workspace`, `worktree`) and V1 (`session`, `message`, `part`, `todo`, `project`, `permission`).

### C. Plugins & Hooks (`1.19.6` Dual V1/V2 Support)
- **Discovery:** `~/.config/opencode/plugins/` (global), `.opencode/plugins/` (project `.ts`/`.js`/package dirs), and `plugins` entries in `opencode.json(c)`.
- **V1 Plugin API (`export const HiveBridge = async (ctx)` or `{ server() }`):** Receives `event` (`session.created`, `session.updated`, `session.idle`, `session.compacted`, `session.deleted`, `session.error`, `file.edited`, `command.executed`) and hooks like `"tool.execute.before"` / `"tool.execute.after"`.
- **V2 Server Plugin API (`Plugin.define({ id, setup(ctx) })`):**
  - Event stream: `ctx.event.subscribe({ types, signal })`.
  - Typed hooks:
    - `ctx.tool.hook("execute.before" | "execute.after", cb)`
    - `ctx.session.hook("prompt" | "context" | "compaction" | "generate" | "title" | "fork" | "model.request" | "http.request" | "http.response" | "retry", cb)`
    - `ctx.permission.hook("evaluate", cb)`
    - `ctx.shell.hook("create.before", cb)`
  - Dual V1+V2 entrypoint pattern (documented in `/docs/build/plugins/server`): `{ ...Plugin.define({ id, setup }), async server() { ... } }`.
- **Observed Error/Quota Quirk on Host:** Background `small=true` / `agent=title` helper calls hit auxiliary cheap models (e.g. `gpt-5.4-nano`) and can log `Insufficient balance` errors in `opencode.log` even when primary session calls work; quota exhaustion logs `AI_APICallError: Free usage limit reached...` to `opencode.log` before appearing in TUI.

---

## 3. OpenAI Codex CLI (`codex-cli 0.172.0`)

**Binary:** `/Users/altan/.local/bin/codex` (`codex-cli 0.172.0`)  
**Official Docs:** `https://developers.openai.com/codex/`

### A. Key Commands & Flags
- **Interactive & Lifecycle Subcommands:**
  - `codex [OPTIONS] [PROMPT]`
  - `codex resume` (`--last`), `codex fork`, `codex queue --thread <UUID|NAME> --message <TEXT> [--resume]`
  - `codex archive <SESSION>` / `unarchive` / `delete <SESSION_UUID> --force`
  - `codex doctor`, `codex debug {models|app-server|prompt-input}`, `codex features list`, `codex migrate-nfs-db`
  - `codex app-server`, `codex remote-control`, `codex exec-server`
- **Non-Interactive `codex exec` (alias `codex e`):**
  - Subcommands: `exec resume [--last | <SESSION_ID>] [PROMPT]`, `exec fork`, `exec review`
  - Accepts `[PROMPT]` arg, piped `stdin` appended as context, or `-` to read full prompt from `stdin`
  - `--json` — emits **JSONL** events on `stdout`:
    - `thread.started` (`thread_id`)
    - `turn.started`
    - `item.started` / `item.completed` (`item.type`: `agent_message`, `reasoning`, `command_execution`, `file_change`, `mcp_tool_call`, `web_search`, `plan_update`)
    - `turn.completed` (`usage`: `input_tokens`, `cached_input_tokens`, `output_tokens`, `reasoning_output_tokens`)
    - `turn.failed`, `error`
  - `--output-schema <FILE>` & `-o, --output-last-message <FILE>`
  - `--ephemeral` (no session rollout persisted), `--skip-git-repo-check`, `--trust`
- **Sandbox, Config & Automation Flags (`codex` & `codex exec`):**
  - `-c, --config <key=value>` (dotted TOML override), `--enable <FEATURE>`, `--disable <FEATURE>`, `-p, --profile <name>` (`$CODEX_HOME/<name>.config.toml`), `--ignore-user-config`, `--ignore-rules`, `--strict-config`
  - `-m, --model <MODEL>`, `-C, --cd <DIR>`, `--worktree`, `--add-dir <DIR>`, `-i, --image <FILE>...`
  - `-s, --sandbox read-only|workspace-write|danger-full-access` (defaults to `read-only` in `exec`)
  - `-a, --ask-for-approval on-request|never`, `--approve-for-me`, `--dangerously-bypass-approvals-and-sandbox` (note `--full-auto` is deprecated/unsupported)
  - **`--dangerously-bypass-hook-trust`** — **CRITICAL for unattended agents:** without this (or pre-recorded SHA-256 trust via `/hooks`), non-managed hooks are skipped or prompt for trust review!

### B. State, Isolation & Config (`CODEX_HOME`, `config.toml`)
- **`CODEX_HOME`** (default `~/.codex`): controls `config.toml`, `hooks.json`, `auth.json`, `sessions/`, `rollout-*.jsonl`, `state_*.sqlite`, `logs_*.sqlite`. **Pre-condition:** target `$CODEX_HOME` directory must already exist on disk before starting `codex`.
- **`CODEX_SQLITE_HOME`** (or `sqlite_home` in `config.toml`): overrides SQLite DB directory.
- **`CODEX_API_KEY`**: per-invocation API key supported in `codex exec`, `codex review`, `exec-server --remote`.
- **Observed on Host (`~/.codex`):** `config.toml`, `auth.json`, `logs_2.sqlite` (**72.2 MB**), `goals_1.sqlite`, `memories_1.sqlite`, `.codex-global-state.sqlite`.
- **Trusted Project Rule:** `<repo>/.codex/config.toml` and `<repo>/.codex/hooks.json` are **only** loaded if the project is trusted (`--trust` or trust state recorded).

### C. Hooks (`hooks.json` / `[hooks]` in `config.toml`)
- **Locations (additive across scopes):** `/etc/codex/hooks.json` → `$CODEX_HOME/hooks.json` → trusted `<repo>/.codex/hooks.json` (plus plugin `hooks/hooks.json`). Enabled by default (`[features] hooks = true`).
- **Schema:**
  ```json
  {
    "hooks": {
      "PreToolUse": [
        {
          "matcher": "Bash",
          "hooks": [{ "type": "command", "command": "...", "timeout": 30, "async": false }]
        }
      ]
    }
  }
  ```
- **Handler Types:** `"command"` and `"mcp_tool"` (supported locally; `"prompt"` and `"agent"` are parsed but skipped!). `timeout` defaults to `600s` (`1s` default / `3s` max for `SessionEnd` and `Interrupt`). Supports `"async": true` (max 8 concurrent background hooks).
- **14 Supported Events:**
  - Session/Subagent: `SessionStart` (`matcher`: `startup|resume|clear|compact|fork`), `SessionEnd` (main only; `matcher`: `other`), `SubagentStart`, `SubagentStop`
  - Turn/Interaction: `UserPromptSubmit`, `PreToolUse`, `PermissionRequest`, `PostToolUse`, `Stop`, `Interrupt` (main only)
  - Model/Context: `PreModelRequest`, `PostModelRequest` (`status`, `error`, `token_usage`), `PreCompact`, `PostCompact`
- **Tool Matcher Canonical Names:** `Bash` (covers shell & `exec_command`), `apply_patch` (also matches `Edit`/`Write`), `mcp__<server>__<tool>`, other local tool names (`spawn_agent` matches `Agent`).
- **Common `stdin` Fields (`snake_case`):** `session_id`, `transcript_path`, `cwd`, `hook_event_name`, `model` (Codex extension), plus `turn_id` and `permission_mode` (`default|acceptEdits|plan|dontAsk|bypassPermissions`) on turn hooks.
- **Blocking / Continuation Output (`stdout` JSON or exit code):**
  - Exit `0`: success (parse JSON `hookSpecificOutput`, `systemMessage`, `continue`, `stopReason`, `decision`, `reason`).
  - Exit `2`: blocks action (or continues on `Stop`/`SubagentStop`), using `stderr` text as reason/prompt.
  - On `Stop`: `{"decision": "block", "reason": "<next prompt>"}` forces Codex to continue with `reason` as the continuation prompt unless `continue: false` overrides it (check `stop_hook_active` to avoid loops).
  - Spilling guard: hook `additionalContext` defaults to `~2,500` tokens (`additionalContextLimit` to customize) before Codex writes overflow to temp disk.

### D. MCP Config Schema (`config.toml`)
- **CLI Syntax:** `codex mcp add [OPTIONS] <NAME> (--url <URL> | -- <COMMAND>...)` (also `list|get|remove|login|logout`).
- **TOML Key:** Plural **`[mcp_servers.<name>]`** in `$CODEX_HOME/config.toml` or trusted `.codex/config.toml`:
  - `stdio`: `command`, `args`, `env`, `env_vars`, `cwd`
  - `Streamable HTTP`: `url`, `auth` (`"oauth"`|` "chatgpt"`), `bearer_token_env_var`, `http_headers`, `env_http_headers`, `http_headers_helper`
  - Lifecycle/Policy: `enabled`, `required`, `startup_readiness` (`"connection"`|`"catalog"`), `startup_timeout_sec` (default `10`), `tool_timeout_sec` (default `60`), `enabled_tools`, `disabled_tools`, `default_tools_approval_mode` (`auto|prompt|writes|approve`), `tools.<tool>.{approval_mode, output_token_limit}`.

---

## 4. Antigravity CLI (`agy 1.5.20`)

**Binary:** `/Users/altan/.local/bin/agy` (`1.5.20`)  
**Official Docs:** `https://antigravity.google/docs/cli/reference.md`, `headless.md`, `hooks.md`, `mcp.md`, `settings.md`

### A. Key Commands & Flags
- **Subcommands:** `acp`, `agent`/`agents`, `changelog`, `conversations {list [--limit --sort size|age] | clean | compact}`, `install`, `mcp {add [-H -e -t stdio|http] <name> <commandOrUrl> [args...] | remove | list | enable | disable}`, `mic-serve`, `models`, `plugin`/`plugins {list|import|install|uninstall|enable|disable|validate}`, `remote-control {start|status|stop}`, `update`.
- **Execution & Session Flags:**
  - `-p, --print, --prompt` (headless single turn — note: takes an **optional value**, so pass `--print=<prompt>` or `-p=<prompt>` **after** `--output-format` so `-p` does not swallow adjacent flags), `-i, --prompt-interactive`, `--print-timeout <dur>` (`0s` default = unlimited), `--disable-slash-commands`
  - `--input-format text|stream-json`, `--output-format text|json|stream-json` (real `agy 1.5.20` emits `"event"` NDJSON objects: `init` with `conversation_id`, `step_update` with `step_type` / `text_delta`, and `result` with `status`, `response`, `usage.total_tokens`), `--json-schema <str|path>`
  - `--model <slug>`, `--effort low|medium|high|xhigh|max`, `--agent <name>`, `--mode accept-edits|auto|plan`
  - `-c, --continue`, `-r, --resume, --conversation <id>`, `--add-dir <dir>` (repeatable), `--project <name|id>`, `--new-project`
  - `--sandbox`, `--dangerously-skip-permissions`
  - **`--settings <json|path>`** — per-session **settings-only** JSON override (never written back to `~/.gemini/antigravity-cli/settings.json`; does NOT load hooks/MCP)
  - `--log-file <path>`
- **ACP v1, verified with Agy 1.5.15:** `agy acp --stdio --sandbox --log-file <path>` accepts text resources in `session/prompt` and advertises `promptCapabilities.embeddedContext`. In plan mode, a synthetic in-workspace read used Agy's native tool even when the client advertised `fs.readTextFile`. The turn also emitted a completed `edit` tool event without a permission request. A separate synthetic read outside the workspace asked for permission and failed when the client cancelled. [Antigravity ACP](https://antigravity.google/docs/ide/extensions/acp/) · [ACP embedded resources](https://agentclientprotocol.com/protocol/v1/content#embedded-resource)

### B. Exact Config, Storage & Isolation Quirks
> **Critical Path Distinction (Verified in `/docs/hooks.md`, `/docs/mcp.md`, `/docs/settings.md`):**
- **Settings:** `~/.gemini/antigravity-cli/settings.json` (`agentMode`: `""` | `"accept-edits"` | `"auto"` | `"plan"`, `toolPermission`: `"request-review"` | `"proceed-in-sandbox"` | `"strict"` | `"always-proceed"`, `enableTerminalSandbox`, `allowNonWorkspaceAccess`, `model`, `modelProvider`, `permissions.{allow,ask,deny}`, `statusLine`, `title`, `customModelsConfig`). Supports `$schema`: `https://antigravity.google/schemas/v1/settings.json`.
- **Account display:** The documented `statusLine` command receives JSON with the signed-in account's `email`. Agy 1.5.15 on macOS emitted it during interactive terminal startup before workspace trust was granted. Office reads it using a temporary session settings override and sends no input to the CLI. [Status line customization](https://antigravity.google/docs/cli/statusline/)
- **Hooks:** `~/.gemini/config/hooks.json` (global) or `<workspace>/.agents/hooks.json` (workspace) or plugin `hooks.json`.
  - **Official warning:** *"Hooks in `~/.gemini/antigravity-cli/settings.json` aren’t loaded."*
- **MCP Servers:** `~/.gemini/config/mcp_config.json` (global) or `<workspace>/.agents/mcp_config.json` (workspace) or `<plugin-root>/mcp_config.json`.
- **Skills / Plugins:** `.agents/skills/<name>/SKILL.md`, `~/.gemini/config/plugins/<plugin>/`, `<workspace>/.agents/plugins/<plugin>/`.
  For repeatable `--add-dir=<path>`, the signed-in Agy 1.5.22 smoke required regular files at the standard `.agents/skills/<name>/SKILL.md` path in the additional workspace. It skipped skill entries listed only in that workspace's manifest and symlinked entries. The Office prepares a private copy of the effective skills for each agent launch. See [Antigravity customization discovery](https://antigravity.google/docs/customization-discovery/).
- **CLI Runtime State (`<app_data_dir>` = `~/.gemini/antigravity-cli`):**
  - `brain/<conversationId>/.system_generated/logs/transcript.jsonl`
  - `conversation_summaries.db` (**6.1 MB observed**), `conversations/`, `log/` + `cli.log`, `mcp/<server>/<tool>.json` (lazy schema cache), `mcp_oauth_tokens.json` (stored in `~/.gemini/antigravity/`).

### C. Hooks Schema & Contract (`/docs/hooks.md`)
- **Top-Level Structure (Named Map — NOT `"hooks": { ... }`!):**
  ```json
  {
    "munder-hive": {
      "enabled": true,
      "PreToolUse": [
        {
          "matcher": "*",
          "hooks": [{ "type": "command", "command": "...", "timeout": 30 }]
        }
      ]
    }
  }
  ```
- **6 Supported Events:**
  - `SessionStart` (returns optional `injectSteps`)
  - `PreInvocation` (receives `invocationNum`, `initialNumSteps`; returns `injectSteps`, `terminationBehavior`: `""|"terminate"`)
  - `PostInvocation` (same inputs; returns `injectSteps`, `terminationBehavior`: `""|"force_continue"|"terminate"`)
  - `PreToolUse` (receives `toolCall.{id,name,args}`, `stepIdx`; returns **required** `decision`: `"allow"|"auto_approve"|"deny"|"ask"|"force_ask"|"deny_unless_prior_grant"`, optional `reason`, `overwrite`, `permissionOverrides`)
  - `PostToolUse` (receives `toolCall`, `stepIdx`, `error`; returns `{}`)
  - `Stop` (receives `executionNum`, `terminationReason`, `error`, `fullyIdle`, `continuationActive`; returns **required** `decision`: `"continue"` | anything else to stop, optional `reason` injected as system message)
- **Handler layout:** Agy 1.5.22 accepts matcher/`hooks` groups for tool events. Lifecycle entries put `command` directly in each array item. A lifecycle handler wrapped in a `hooks` group rejects the named hook file, including its tool hooks.
- **ACP hook behavior, verified on Agy 1.5.15 on macOS:** The cwd passed to `session/new` supplies `.agents/hooks.json`, including on a reused process. A `PreToolUse` denial blocked a native read and an edit before execution. A nonzero hook exit, malformed output, and timeout also blocked reads. The successful read control returned content from the same kind of synthetic workspace. [PreToolUse response contract](https://antigravity.google/docs/hooks/#pretooluse)
- **Native read correlation, verified on Agy 1.5.27 on macOS and Linux amd64:** `PreToolUse.toolCall.id` matched `session/update.update.toolCallId` for a synthetic `read_file` call. The hook supplied `toolCall.args.Path`, and the ACP update supplied `rawInput.Path` and `kind: "read"`. The Linux probe correlated the approved read and blocked the excluded file in the same turn. Office uses the matching call ID and exact staged path to verify completion. [ACP tool-call updates](https://agentclientprotocol.com/protocol/v1/tool-calls)
- **Observed skill loads:** Successful `PostToolUse` events for `read_file` carry `toolCall.{id,name,args.Path}`, `error`, and `result`. Explicit `/skill-name` expansion was observed in the latest `USER_INPUT` entry's additional metadata in the `Stop` hook's `transcript_full.jsonl`. The Office records only evidence pointing to the agent's Office skill copy, with no prompt, transcript text, or tool output retained in skill history.
- **Common `stdin` Fields (`camelCase`):** `conversationId`, `workspacePaths`, `transcriptPath`, `artifactDirectoryPath`, `modelName`, `lastUserInput`, `hookEventName`, `cwd`.
- **Canonical Tool Names Matched Verbatim:** `read_file`, `write_file`, `edit_file`, `run_command`, `manage_task`, `schedule`, `search_web`, `call_mcp_tool` (lazy) or `mcp_<server>_<tool>` (eager), `list_resources`, `read_resource`, `invoke_subagent`, `define_subagent`, `send_message`, `manage_subagents`, `ask_question`, `generate_image`.

### D. Headless & Bidirectional Streaming (`--output-format` & `--input-format`)
- **JSON Envelope (`--output-format json`):** `{ conversation_id, status (SUCCESS|ERROR|CANCELED|INTERRUPTED|INVALID|WAITING|RUNNING), response, error?, duration_seconds, num_turns, structured_output?, json_schema?, usage }`.
- **NDJSON Stream (`--output-format stream-json`):**
  1. `{"event":"init","conversation_id":"...","init":{"cwd","tools","permission_mode","model?","agent?","json_schema?"}}`
  2. `{"event":"step_update","step_update":{"conversation_id","step_index","state":"ACTIVE"|"DONE","step_type":"user_input"|"agent_response"|"tool"|"checkpoint","tool_name?","text_delta?","duration_seconds?","usage?","tool_info?","subagent_info?"}}`
  3. `{"event":"result","result":{ ...same shape as json envelope... }}`
- **Continuous Stdin Pipe (`--input-format stream-json --output-format stream-json`):** Write NDJSON `{"event":"user","message":{"content":"..."}}` per turn (Note: must NOT pass `-p` or slash commands like `/model` when using stdin stream; `num_turns` & `usage` in `result` are cumulative per session, `response` is per turn; close `stdin` to terminate cleanly with exit `0`).
- **Permissions Note in `v1.5.7+`:** `agy -p` defaults to `auto` mode if `agentMode` is unset and `auto` is supported; tool denials in headless mode soft-deny and print a notice to `stderr` while exiting `0` unless `--dangerously-skip-permissions` or scoped `permissions.allow` rules in `settings.json` allow them.

### E. MCP Config Schema (`mcp_config.json`)
- Top key `"mcpServers"`:
  - `stdio`: `command`, `args`, `env`, `cwd`
  - Remote Streamable HTTP (`sse` / `httpUrl` unsupported): `serverUrl` (or `url`), `headers`, `authProviderType` (`"google_credentials"`), `oauth.{clientId,clientSecret}`
  - Controls: `disabled`, `enabledTools`, `disabledTools`, `tools.<name>.{eager, background}`, `timeoutSeconds` (`180` call / `300` connect; `-1` disables timeouts).

---

## 5. Claude Code (`claude`, Future Target Parity — Docs Reference)

> **Note:** `claude` is **not** installed locally on this host (`which claude` not found), so exact binary `--version` and flag help must still be probed on first install. Below are facts verified from `https://code.claude.com/docs/`.

- **Isolation:** `CLAUDE_CONFIG_DIR` (defaults to `~/.claude`); `--settings <file-or-json>`, `--setting-sources user,project,local`, `--bare` (isolates from user keychain/OAuth and requires `ANTHROPIC_API_KEY`).
- **Config Files:** `~/.claude/settings.json`, `<repo>/.claude/settings.json`, `<repo>/.claude/settings.local.json`, and project `.mcp.json` (`"mcpServers"`).
- **Headless Mode:** `claude -p "<prompt>" --output-format json|stream-json [--verbose --include-partial-messages]`.
- **Hooks (`"hooks"` in settings):** Events include `SessionStart`, `SessionEnd`, `UserPromptSubmit`, `PreToolUse`, `PostToolUse`, `Stop`, `StopFailure`. Handler `type`s: `"command"`, **`"http"`** (direct POST webhook to `$MD_HOOK_URL`), `"mcp_tool"`, `"prompt"`, `"agent"`.
- **MCP:** `claude mcp add ...`, `claude mcp login <name>`, project `.mcp.json`.

---

## 6. Direct Design Implications for `ProviderAdapter` (`md-providers`)

When implementing **Phase 1–3** from [ARCHITECTURE_ROADMAP.md](../../ARCHITECTURE_ROADMAP.md), do **not** write provider-agnostic code that secretly assumes one provider's file layout:

1. **Hook Generation & Normalization Cannot Share One File Writer:**
   - **OpenCode:** Needs JS/TS plugin code in `.opencode/plugins/` (`HiveBridge` supporting V1 `server()` & V2 `setup(ctx)`).
   - **Antigravity (`agy`):** Uses named-map `~/.gemini/config/hooks.json` or `<workspace>/.agents/hooks.json` (`camelCase` stdin `conversationId`/`hookEventName`/`toolCall`) — **not** `~/.gemini/antigravity-cli/settings.json`.
   - **Codex:** Uses `{ "hooks": { ... } }` in `$CODEX_HOME/hooks.json` or trusted `.codex/hooks.json` (`snake_case` stdin `session_id`/`hook_event_name`), and requires **`--dangerously-bypass-hook-trust`** for zero-prompt automation unless SHA-256 trust hashes are registered.
   - **Claude:** Uses `{ "hooks": { ... } }` in `settings.json` and supports `"type": "http"` natively without shelling out to `curl`/Node.
2. **MCP Config Generation Must Be Typed Per Provider:**
   - Serialize one canonical `McpServerSpec` into: OpenCode (`mcp.servers.<name>` + V1 fallback), Codex (`[mcp_servers.<name>]` TOML), Antigravity (`mcpServers.<name>` JSON in `.agents/mcp_config.json` / `~/.gemini/config/mcp_config.json`), Claude (`.mcp.json`).
3. **Structured Runners Beat PTY Scraping:**
   - **OpenCode:** `opencode run --format json` (or `opencode serve` HTTP/SSE)
   - **Codex:** `codex exec --json --sandbox workspace-write --dangerously-bypass-hook-trust`
   - **Antigravity:** `agy -p ... --output-format stream-json` or persistent `agy --input-format stream-json --output-format stream-json`
   - Keep PTY interactive mode only for human-visible Terminal tabs (`TerminalView`).
4. **Isolation & DB/Log Hygiene Must Map Per Provider Storage Layout:**
   - **OpenCode:** Per-office `XDG_DATA_HOME` / `XDG_STATE_HOME` / `OPENCODE_DB` + rotate `log/opencode.log` (`32 MB`+) and warn/prune bloated `opencode.db` (`589 MB`+).
   - **Codex:** Pre-create per-office `CODEX_HOME` & `CODEX_SQLITE_HOME` directories before launch; monitor `logs_*.sqlite` (`72 MB`+) & `rollout-*.jsonl`.
   - **Antigravity:** Monitor `~/.gemini/antigravity-cli/log/`, `brain/*/logs/transcript.jsonl`, and `conversation_summaries.db` (or clean stale via `agy conversations clean` / retention policy).
