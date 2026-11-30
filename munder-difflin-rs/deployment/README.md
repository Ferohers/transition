# Remote AI on amd64

The app runs directly as a Rust server in Debian, as UID 10001. The image includes
OpenCode 1.19.6, Antigravity CLI, Chromium, the pinned managed browser driver,
Git, uv, and MemPalace 3.3.5 with uv-managed Python 3.10. Node.js is optional
in Settings and omitted from this image.
OpenCode stays on v1 for compatibility with the app's hook and session integration.
The Google installer supplies the current Antigravity CLI at build time.

## Stage 1 · Build and deploy privately

Run **Remote AI image** manually from GitHub Actions. After the smoke test, the
workflow publishes `ghcr.io/ferohers/transition:sha-<commit>` and advances
`ghcr.io/ferohers/transition:amd64` for the default branch. Ordinary pushes do
not build images. Use an exact SHA tag for upgrades and rollbacks. New GitHub
Container Registry packages are private by default. For a host without registry
credentials, load the image with `docker load`, or build it on that host from
the same public source commit and use its local tag.

Put `compose.yaml` and `.env.example` in `~/remote-ai` on the Docker host.
Create `.env` with mode 600 and set `MD_IMAGE` to your available image tag.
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

The host only listens for the app on loopback. The `tunnel` Compose profile stays
off in Stages 1 and 2. Use `/home/office/workspace` as the primary workspace.
With the default bind mount, projects are visible on the host under
`./office-home/workspace/hive/projects`. The project picker and project
creation API use the active workspace's `hive/projects` directory. The
mount also holds app data and provider logins. Mounting the parent allows
the backup restore operation to replace workspace directories atomically.

### Authorize an OpenCode MCP server from your Mac

After adding the MCP server to the remote OpenCode configuration, run this from
the repository on your Mac with Python 3 and your existing SSH access to
`tr.iz.ci`.

```sh
python3 munder-difflin-rs/deployment/mcp-auth.py canva
```

Replace `canva` with the configured name of the MCP server. Open the printed
approval link in a browser on the same Mac while the command is still running.
OpenCode allows five minutes to approve. The command relays the callback over SSH
directly to `remote-ai-app-1`, checks that OpenCode reports the server connected,
and closes the local listener. Keep the callback URL in the browser because it
contains a one-time authorization code.

This helper uses the default OpenCode v1 callback at
`127.0.0.1:19876/mcp/oauth/callback`. If a previous sign-in is still using the
port, finish it or let it expire before starting a new one.

### Authorize Antigravity CLI from your Mac

The image includes `agy`. In the web app, open **Settings → Prerequisites →
Antigravity sign-in**. Start a sign-in, open the Google approval link, then paste
the authorization code or browser return URL into the form. The office checks
the result with `agy models`. The CLI stores the credential in the mounted home
of the Linux user that runs your office agents.

The SSH fallback starts the same interactive login inside the app container.

```sh
ssh -t tr.iz.ci 'docker exec -it -w /home/office/workspace remote-ai-app-1 agy acp --login'
```

Open the URL it prints, approve the Google sign-in, and paste the code or browser
return URL into that terminal prompt. The CLI uses the app's mounted home for
its saved sign-in. Verify it with `agy models` in the same container. Open an
interactive `agy` session and enter `/usage` to see your Google model quotas.
The web Limits panel also reads these quotas from `agy` 1.5.20 or newer and
shows the percentage used. It shares one successful reading across tabs for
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

1. Run `sh smoke.sh` next to the Compose file. Confirm Settings → Prerequisites
   shows Git, uv, MemPalace, OpenCode, and Antigravity. MemPalace can report
   installed before it indexes its first workspace.
2. Check Home, Settings, and IDE over SSH. Verify file links, live terminal
   output, WebSocket reconnect after a restart, and persistent app and project data.
   Run `docker compose exec -T app sh -eu < browser-smoke.sh` to exercise the
   managed browser and save `browser-proof.png` under
   `workspace/hive/projects/browser-smoke-test` in the bind mount.
3. In the volume, sign in to OpenCode's chosen provider and to Antigravity using
   its documented CLI flow. Confirm one real response from each through the app,
   then restart and verify both logins still work.
4. In a disposable Compose project and volume, create a project with a file, an
   agent, a task, and a conversation. Export and download a backup, then restore
   into a second fresh volume. Compare the files, project paths, agents, inbox,
   and task board. Keep the active deployment out of the reset drill.
5. Give Altan one project, verify the handoffs and final artifact, then give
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

**Settings → Memory & Knowledge** shows the last automation run. It archives
older sections of oversized notes and refreshes the local MemPalace index every
ten minutes. The panel also offers manual runs and the MemPalace wake-up digest.
Use the per-agent Codex Memory switch to include that agent's Codex memories.
The first semantic run may download the selected local embedding model.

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
