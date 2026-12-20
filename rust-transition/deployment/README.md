# Duman Office on amd64

The app runs directly as a Rust server in Debian, as UID 10001. The image pins
OpenCode 2.6.6 and Agy 1.5.27, plus Node.js 22, Firefox, the managed browser
driver, Git, uv, and MemPalace 3.3.5 with uv-managed Python 3.10. Codex and
Claude Code are not installed in the office image.

## Stage 1 · Build and deploy privately

Run **Duman Office image** manually from GitHub Actions. Ordinary pushes run CI.
The workflow checks `/health` and `/ready` before and after container replacement,
runs the provider, browser and UI checks, then verifies that the running container
uses the built image. A separate offline drill tests nine handoffs over three
cycles and one forced restart. Any loss, duplicate, failed command or missing
final count stops publication.

The run summary and `office-release` artifact record the commit, Docker image ID
and delivery totals. The workflow publishes that image to
`ghcr.io/ferohers/duman-office:sha-<commit>` and advances `latest`. Default branch
builds also update `amd64`. Retention keeps two versions. For a rollout, pass
the full revision label of the running Office as `rollback_revision`. This keeps
the live image even when a newer build was published without being deployed.
Cleanup stops before deletion if the selected tag is missing or the protected
images cannot fit within the two-version limit.

Use `promote_run` with a successful build run ID to reuse a published image.
The workflow pulls the SHA tag, checks it against the original report and runs
the short drill on the pulled image before changing `latest`. A missing or expired
report on a build that used verification stops promotion. For older builds that
predate reports, the workflow warns that it cannot compare the original ID and
checks the revision label, platform and drill results. A promotion leaves the
running Office untouched.

### Manual Azure image

Run the [Azure image pipeline](../../.azure/duman-office-image.yml) on `main` for an
explicitly requested Azure Container Registry build. Its defaults use `duman-acr` and
`altanduman.azurecr.io/duman-office`. Azure runs the Linux and macOS source jobs first,
including the full Linux browser suite, then the shared image checks and restart drill.
Both providers upload `office-release` and `browser-proof` before publishing.
They share the release verifier and retention rules. Each registry has its own
commit history, tags and image IDs.

Set `rollbackRevision` to a full **Azure** SHA to protect its ACR tag. Leave it at
`none` when there is no protected revision. `keepImages` defaults to two.
For a prior verified Azure build, set `promoteRun` to its numeric build ID. The
pipeline requires a successful publication and the original report, then pulls
and verifies the image again before advancing `latest`. Set `cleanupOnly` with
`promoteRun` at zero for retention alone. Wait for one Azure registry operation
to finish before starting another. Neither pipeline deploys the live Office.

### Initial host setup

For the initial setup on `tr.iz.ci`, put `compose.yaml`, `.env.example`, and `smoke.sh` in `~/remote-ai` on the Docker host.
Create `.env` with mode 600 and set `MD_IMAGE=ghcr.io/ferohers/duman-office:latest`.
Pull the candidate with `docker compose pull app`. Verify its revision, platform,
image identity and isolated checks before starting it. Pin `MD_IMAGE` to
`ghcr.io/ferohers/duman-office@sha256:<verified-manifest-digest>` in the private
environment file. Keep the same mount and Compose project name to retain data.
For an existing Office follow [the rollout comparison](#compare-a-remote-rollout).
Set `MD_OFFICE_HOME` to an existing directory on the Docker host if using
a location other than `./office-home`. The app runs as UID and GID 10001.

```sh
cd ~/remote-ai
umask 077
test -e .env || cp .env.example .env
sudo install -d -m 0700 -o 10001 -g 10001 ./office-home ./office-home/workspace
docker compose config --quiet
docker compose up -d --wait --pull never app
```

Open a key-authenticated tunnel from your computer and visit
`http://127.0.0.1:13110` in your browser.

```sh
ssh -NT -o BatchMode=yes -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:13110:127.0.0.1:3110 tr.iz.ci
```

After each deployment, run the browser check from `rust-transition/web`
with the tunnel open. It reads the deployed assets, startup snapshot and terminal
lists, then checks navigation to Tasks and back Home. It skips the task ledger,
notification acknowledgements and server sockets and refuses a fixture workspace.

```sh
npm ci
npx playwright install --only-shell chromium
OFFICE_SMOKE_URL=http://127.0.0.1:13110 OFFICE_SMOKE_SUITE=live npm run smoke
```

The release workflow also covers dispatch, answering in Ask me, and marking a task
complete on its isolated Office server. `OFFICE_SMOKE_WORKSPACE` enables that
fixture on an unused, loopback-only server with an explicit URL and empty roster.
Leave it unset for the deployed office. See the [test map](../TESTING.md).
For an optional WebKit run, install `webkit` with Playwright and set
`OFFICE_SMOKE_ENGINE=webkit`. Check two-way voice separately in Chrome and Safari
using the intended microphone or headset.

When a task stalls, follow the server log by task or agent ID. Dispatch, wake, quota,
and Ask me resolution events carry an `event` field and the relevant IDs.

```sh
docker compose logs --since 30m app | rg 'task_dispatch|agent_wake|agent_quota_paused|task_question_resolved'
```

The host only listens for the app on loopback. The `tunnel` Compose profile stays
off in Stages 1 and 2. Use `/home/office/workspace` as the primary workspace.
With the default bind mount, projects are visible on the host under
`./office-home/workspace/hive/projects`. The project picker and project
creation API use the active workspace's `hive/projects` directory. The
mount also holds app data and provider logins. Mounting the parent allows
the backup restore operation to replace workspace directories atomically.

### Authorize an OpenCode MCP server from your Mac

Enable the server for the intended OpenCode agent in **Advance → Roles &
Skills**, then restart that agent. Open its terminal, run `/mcps`, select the
server, and open the approval link on your Mac. If the browser cannot reach the
loopback callback, copy the full callback URL into OpenCode's waiting sign-in
prompt. The URL contains a one-time code and should stay between your browser
and the agent terminal. Check that the server shows **connected** before using it.

OpenCode can briefly report an empty MCP list while a new workspace is starting.
Recheck from the same running session after startup. The per-agent config uses
the OpenCode V2 `mcp.servers` format. Global broker integrations are configured
separately in the office.

#### Public OAuth clients for remote OpenCode MCPs

In **Settings → OpenCode**, choose **Configure OAuth** on a remote MCP or
**Add MCP**. Enable **Use a registered OAuth client** for a public client ID
accepted by that server. Supply the registered HTTP loopback callback URL
(with its port) and space-separated scopes if required. Blank optional fields
use OpenCode defaults. Keep any saved registration by leaving its fields
untouched. Switching the option off and saving restores automatic OAuth for
that server. This does not revoke existing tokens at the provider.

Each provider controls its own registrations. The same client ID and callback
may be rejected by a different service. Never enter client secrets here.

#### Leonardo.Ai with OpenCode

Open **Settings → OpenCode → Add MCP → Leonardo.Ai**. If you already added
the v2 endpoint, use **Configure OAuth** on that row to keep its name.
Enable the registered client option and enter an authorized public client ID. The preset uses
`https://mcp.leonardo.ai/v2/mcp`, the loopback callback
`http://localhost:8787/callback`, and the scopes
`mcp.generate mcp.assets mcp.agent offline_access`. Leave existing fields untouched to
retain a saved registration. Office does not need an API key.

Keep port 8787 available on the OpenCode host during sign-in. After saving,
select **Connect** on the Leonardo row and open the sign-in link. If Office has
saved credentials but no connected agent, **Sign in again** starts a fresh
attempt without removing the configuration. Approve access in the browser.
If sign-in does not finish automatically, copy the entire loopback URL from
the address bar, including `code` and `state`, even if the page fails to load.
Paste it only into the callback field in Office and select **Verify sign-in**.
Restart the intended OpenCode agent after changing its configuration, then
select **Refresh**. **Signed in** indicates saved credentials. **Connected**
indicates a running agent has reported a connection.
If Leonardo rejects the client metadata, check the registration with the
provider before trying again. Generation uses Leonardo account credits.

### Authorize Agy (Google Antigravity CLI) from your Mac

The image includes `agy`. In the web app, open **Settings → Prerequisites →
Antigravity sign-in**. Start a sign-in, open the Google approval link, then paste
the authorization code or browser return URL into the form. The office checks
the result with `agy models`. The CLI stores the credential in the mounted home
of the Linux user that runs your office agents.

The SSH fallback starts the same interactive login inside the app container.

```sh
ssh -t tr.iz.ci 'docker exec -it -w /home/office/workspace remote-ai-app-1 agy acp --login'
ssh -t tr.iz.ci 'docker exec -it -w /home/office/workspace remote-ai-app-1 opencode mcp auth canva'
```

Open the URL it prints, approve the Google sign-in, and paste the code or browser
return URL into that terminal prompt. The CLI uses the app's mounted home for
its saved sign-in. Verify it with `agy models` in the same container. Open an
interactive `agy` session and enter `/usage` to see your Google model quotas.
The web Limits panel also reads these quotas from Agy and shows the percentage
used. It shares one successful reading across tabs for
five minutes. If the backend cannot retrieve quota data, the panel directs you
to `/usage` in the agent's terminal.

### Move an existing installation from the named volume

With the old Compose file still in place, stop the app and copy its home into
an empty bind directory. Substitute your chosen bind directory in both commands.

```sh
docker compose stop app
sudo install -d -m 0700 -o 10001 -g 10001 ./office-home
sudo docker compose cp -a app:/home/office/. ./office-home/
```

Confirm the workspace files and `./office-home/.local/share/munder-difflin-rs`
copied successfully. Install the new Compose file, set `MD_OFFICE_HOME` and the
new image tag in `.env`, and start the service with the same tunnel profile
as before. Preserve the old named volume for rollback. Project paths inside
the container stay the same when the workspace was already under
`/home/office`.

## Stage 2 · Verify the Linux deployment

1. Use the current repository check from `rust-transition/` so an older copy on
   the host cannot silently skip readiness. This command leaves Compose running.

   ```sh
   ssh -o BatchMode=yes tr.iz.ci 'cd ~/remote-ai && sh -s -- --read-only' < deployment/smoke.sh
   ```

   With the current script installed, `sh smoke.sh --read-only` next to the
   Compose file is equivalent. Confirm Settings → Prerequisites
   shows Git, uv, Node.js, MemPalace, OpenCode, and Agy. MemPalace can report
   installed before it indexes its first workspace.
2. Check the UI over the tunnel as above. Compare active work, holds, queues,
   receipts, storage and advancing poller timestamps with the pre-restart snapshot.
   Keep the previous image available for rollback.

### Compare a remote rollout

The only live Office runs on `tr.iz.ci`. Keep the macOS LaunchAgent disabled.
Before an approved restart, record the previous image digest for rollback. Confirm
the pulled manifest belongs to the requested revision. If the Docker host shows
a manifest digest and the workflow recorded a config ID, inspect that exact
manifest and match its `config.digest` to the report. Verify the actual running
digest and revision again after replacement.

From `rust-transition/` on your development machine, take the baseline immediately
before the restart. Use the same shell for the comparison after readiness returns.

```sh
before=$(mktemp)
cargo run --locked -q -p md-release -- --snapshot > "$before"
```

Stop if the snapshot fails. After the approved rollout and the read-only checks above, run

```sh
cargo run --locked -q -p md-release -- --compare "$before"
```

Both commands use SSH to read the remote loopback APIs and verify poller progress.
The local file holds counts and SHA-256 digests. Delete it after review.
The comparison ignores process IDs and row order. It checks terminal and resident
IDs, running flags, holds, open work, receipts, human questions, transfers, pending
spawns, queues and saved browser storage metadata. It cannot prove website access.
These reads are sequential. A legitimate change during sampling can require review.
A mismatch exits nonzero and names the affected sections. Check live evidence
against the expected returns and preserved stops. Never automatically wake agents,
resubmit work or roll back in response to a difference.

### Separate acceptance exercises

Use disposable homes for these exercises. The image workflow's `smoke.sh --fixture`
can recreate containers. Its `browser-smoke.sh` writes files inside the workspace.
Keep both away from the shared deployment. Test file links, live terminal output,
WebSocket reconnect and persistence in isolation.

1. Only for an explicitly requested provider check, sign in to OpenCode's chosen provider and to Antigravity using
   its documented CLI flow. Confirm one real response from each through the app,
   then restart and verify both logins still work.
2. In a disposable Compose project and volume, create a project with a file, an
   agent, a task, and a conversation. Export and download a backup, then restore
   into a second fresh volume. Compare the files, project paths, agents, inbox,
   and task board. Keep the active deployment out of the reset drill.
3. Give Altan one project, verify the handoffs and final artifact, then give
   Altan a second independent project. Check that its tasks, workspace, files,
   and outputs stay separate. Exercise MemPalace recall with a non-sensitive
   fixture after the initial model download.

## Stage 3 · Enable Cloudflare Access after Stage 2

1. Create a Cloudflare Access self-hosted application for the chosen app hostname.
   Add an OIDC identity provider in the Cloudflare dashboard with the issuer,
   client ID, and client secret. Configure the IdP callback shown by Cloudflare
   and an allow policy for the intended users. The `OIDC_*` sample values are
   dashboard setup references.
2. Route that hostname to `http://app:3110` in the remotely managed tunnel.
   Preserve the browser hostname and enable the connector's **Protect with
   Access** option with the team's name and that application's audience tag.
   This makes cloudflared validate the Access JWT before it forwards requests.
3. Set `MD_TRUSTED_ORIGIN` to the app's exact HTTPS origin and
   `CLOUDFLARED_TOKEN` to the current connector token in the private `.env`.
   Start with `docker compose --profile tunnel up -d --wait`. The Rust origin
   guard checks Host and browser Origin. Cloudflare Access handles login.
4. Verify a signed-out browser is redirected to Access, a denied account is
   blocked, and an allowed account can use the app, terminal, and WebSocket.
   Keep the host port on loopback for SSH maintenance.


### Memory automation and file sharing

Share downloads allow five failed password attempts per source and link in a
30-second window. The server uses the socket peer by default. To track each
Cloudflare visitor separately, set `MD_TRUSTED_SHARE_PROXY_IP` to the fixed
private IP of the cloudflared connector as seen by the app. The server then
accepts `CF-Connecting-IP` only from that peer and on `MD_TRUSTED_ORIGIN`.
Keep the connector private, preserve Access JWT validation, and use Cloudflare
rate limiting for the download path before enabling external sharing.

**Settings → Memory & Knowledge** shows the last automation run. It archives
older sections of oversized notes and refreshes the local MemPalace index every
ten minutes. The panel also offers manual runs and the MemPalace wake-up digest.
The first semantic run may download the selected local embedding model.

### Update the office engines

Change the pinned package versions in the Rust workspace’s `Dockerfile`. Use
the manual **Duman Office image** workflow on GitHub Actions to build, test
and publish the image. On the office host,
run `docker compose pull app` followed by `docker compose up -d --wait app` from
the deployment directory. Record the previous commit tag before switching so
`sh update-image.sh ghcr.io/OWNER/REPO:sha-<full-commit>` can restore that image.
The app home is a bind mount,
so replacing the image does not overwrite installed skills, MCP credentials,
agent records, or projects stored there. OpenCode MCP configuration and selected
skills are installed in that agent's private directory. Agy reads workspace MCP
configuration from the project's `.agents/mcp_config.json`, so Agy agents on the
same project share that MCP server list. Agy hooks also live at project scope.
Do not self-update a CLI inside a running image: those edits disappear when the
container is replaced.

Advance → Roles & Skills shows the shared skill's installed content revision and
the revision bundled with the app. **Install** adds a shared copy. **Update** is
explicit and retains the previous files in a hidden backup beside the skill.
A restart picks up updates for agent copies that match a previous shared revision.
In **Advance → Roles & Skills**, **Refresh** checks the original publishers of
bundled role skills and approved GitHub skills against the pinned revision.
Refresh leaves skill files untouched. If GitHub limits its API, the Office
reads the same public publisher trees through Git over HTTPS. Use **Review
upstream changes** to inspect the publisher's comparison and **Apply update**
to confirm that revision. If the publisher advances before confirmation,
refresh and review again. **Roll back**
restores the revision that preceded the last apply. Restart agents after either
action to load the restored or updated shared files.

Shared skills and their backups live in `~/.agents/skills`. Publisher revision
records live in `~/.agents/office-skill-revisions`. With the supplied Compose
file both directories live in the mounted Office home and persist across image
replacements. Keep both directories when migrating the Office home.

For a missing skill, workers check the shared inventory, then search skills.sh
with generic keywords using the procedure in the Office's `hive/COMMANDS.md`.
God reviews the proposal against the assigned task. Forwarded proposals
appear under **Skill proposals** in **Advance → Roles & Skills** with the pinned
GitHub source. An operator approves the installation. God coordinates any
agent restart. The Office keeps proposal records in `hive/skill-proposals`.

For an active OpenCode agent, **Connection seen** means the office log recorded
a connection during that agent's current process. **Unverified** means the
office lacks that evidence. **Sign-in required** means OpenCode reported that
the hosted server needs authorization. Complete sign-in from the provider terminal.
MCP rows show the configured package pin when available. Update those pins through
a tested image release. Hosted MCP services manage their own versions.
Template **Connections** refer to Settings → Integrations. Provider MCP
authorization happens separately in the provider. Agy reads Office-managed
skills from an agent-specific discovery workspace. Workers on the same project
also see that project's own skills and MCP configuration.
For a task with `requiresMcp`, use the server ID shown in the agent's settings.
Dispatch checks the office-managed configuration for that agent, including any
selected temp template. The receiving CLI still reports whether the server is
connected and authorized.

**Settings → File sharing** uploads a selected browser file and creates a
password-protected link for up to 24 hours. Copy the password when the link is
created. The server retains its hash and shows only the link on later visits.
Recipients need access through the existing office sign-in. Revoking a link or
restarting the office ends the share. The app accepts files up to 100 MiB,
subject to the reverse proxy's upload limit.

### Control OpenCode tools

Open **Budget & breaker** on the orchestrator or **Details** on another
OpenCode agent. Set **Shell commands** or **File edit tools** to **Ask** to
review each new call in Tool controls. **Approve once** releases the waiting
call. **Reject** and the two-minute timeout stop it. Later calls still ask.

Start or restart the agent after upgrading so its hook connects. **Block**
stops calls in that tool group. **Allow** leaves the engine's own permission
rules in effect. Tool settings reset when the office server restarts. Shell
commands can also write files, so configure both groups when both routes need
review.

## Isolated coordination drill

For a rollout use `sh deployment/coordination-soak.sh --check-only sha256:<image-id>`
with the verified local Docker image ID. It exits after three cycles. Compare
the final counts with the release report. The longer run below is separate.

Run `sh deployment/coordination-soak.sh <full-git-sha>` from the Rust workspace on the Docker host after **Duman Office image** publishes that revision. Only the launcher and `scripts/coordination_soak.py` are needed on the host. Preserve their relative paths and make the Python file readable by container UID 10001.

The launcher verifies the published SHA label, exercises three cycles including a forced restart, then starts a detached container for at most 24 hours. The drill requests 23.98 hours, reserving just over a minute for its last restart and final totals. A separate 86,390-second cutoff stops a hung process. A cutoff is a failed verification. It uses no published ports, external network, provider accounts, Compose environment or production volume. A read-only script mount and private temporary storage keep the test separate. The image includes Python through the MemPalace environment.

Each cycle sends duplicate approval requests for three synthetic recipients. Every batch checks all its inbox and queue records across a process restart. The drill logs memory and restart timing and exits on a failed check. It measures the server delivery path. Run the separate Rust suites for worker execution, quota and dependency behavior.

Use `docker logs --tail 10 office-soak-<first-12-sha>` to inspect progress. Confirm exit code zero and a final `finished` record before reporting success. Closing SSH leaves the container running. A host restart interrupts the trial. Preserve the logs before removing the test container.
