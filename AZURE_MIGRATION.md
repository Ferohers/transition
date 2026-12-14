# Azure Repos & Private Docker Migration Guide (`AltanDuman/Rusty`)

This guide covers moving this repository to **Azure Repos** (`git@ssh.dev.azure.com:v3/AltanDuman/Rusty/Rusty`), setting up another Mac with your SSH key, and building/publishing **100% private Docker images via Cloud CI (Azure Pipelines)** for `tr.iz.ci` to pull.

> **Hard Rule:** Docker images are ALWAYS built in Cloud CI and pulled on `tr.iz.ci`. Never build Docker images locally or on the VPS.

---

## 1. Push the Repository from This Mac to Azure Repos

This Mac is already configured in `~/.ssh/config` to authenticate with `~/.ssh/id_rsa_azure`.

```bash
cd /Users/altan/Documents/transition

# Verify SSH auth (expected: "remote: Shell access is not supported.")
ssh -T git@ssh.dev.azure.com

# Add Azure remote and push main + classic
git remote add azure git@ssh.dev.azure.com:v3/AltanDuman/Rusty/Rusty
git push -u azure main
git push azure classic
```

Once verified in Azure DevOps (`https://dev.azure.com/AltanDuman/Rusty/`), switch `origin` from GitHub to Azure:

```bash
git remote remove origin
git remote rename azure origin
git branch --set-upstream-to=origin/main main
git remote -v
```

---

## 2. Transfer SSH Key & Setup on Another Mac

> **Security:** Never commit private keys (`id_rsa_azure`) to Git or upload them to public storage. Transfer them directly via AirDrop, encrypted USB, or `scp`.

### A. Copy the key files to the second Mac
Copy these two files from this Mac into `~/.ssh/` on the other Mac:
- `~/.ssh/id_rsa_azure` (private key)
- `~/.ssh/id_rsa_azure.pub` (public key)

### B. Fix permissions on the second Mac
```bash
mkdir -p ~/.ssh
chmod 700 ~/.ssh
chmod 600 ~/.ssh/id_rsa_azure
chmod 644 ~/.ssh/id_rsa_azure.pub
```

### C. Add Azure SSH config on the second Mac (`~/.ssh/config`)
macOS OpenSSH requires `+ssh-rsa` for Azure DevOps RSA keys:

```bash
cat >> ~/.ssh/config <<'EOF'

Host ssh.dev.azure.com
    HostName ssh.dev.azure.com
    User git
    IdentityFile ~/.ssh/id_rsa_azure
    IdentitiesOnly yes
    HostkeyAlgorithms +ssh-rsa
    PubkeyAcceptedAlgorithms +ssh-rsa
EOF
chmod 600 ~/.ssh/config
```

### D. Test & Clone on the second Mac
```bash
ssh -T git@ssh.dev.azure.com
# Expected: "remote: Shell access is not supported."

git clone git@ssh.dev.azure.com:v3/AltanDuman/Rusty/Rusty ~/Documents/transition
cd ~/Documents/transition
```

*(Optional: If you also want to copy local non-git files from this Mac — such as `copy.md`, `~/Library/Application Support/munder-difflin-rs/` config/browser sessions, or `~/HarnessAgents/` — transfer those separately via AirDrop/USB/rsync.)*

---

## 3. Private Docker Images via Azure Pipelines (Cloud CI Only)

### Step A: Pick a Private Container Registry
- **Docker Hub Free:** 1 private repository free (e.g. `altanduman/duman-office`, no 500 MB cap).
- **Azure Container Registry (ACR) Basic:** ~$5/month, 10 GB private storage, native Azure Pipelines integration.

### Step B: Enable Azure Pipelines Hosted Runners (One-Time for New Orgs)
- New Azure DevOps organizations start with `0` Microsoft-hosted parallelism until you submit Microsoft's free grant form:
  `https://aka.ms/azpipelines-parallelism-request`
- Once approved (~1–2 business days), you get **1,800 free private CI minutes/month**.

### Step C: Connect Registry to Azure Pipelines
1. In Azure DevOps → **Project Settings → Service connections → New service connection → Docker Registry** (choose Docker Hub or Azure Container Registry) and name it (e.g. `duman-registry`).
2. Add `azure-pipelines.yml` at the repo root mirroring `.github/workflows/remote-ai-image.yml`:
   - Web check (`rust-transition/web`: `npm ci && npm run check`)
   - Build `linux/amd64` image from `rust-transition`
   - Run `smoke.sh`, `provider-smoke.mjs`, `browser-smoke.sh`, and Playwright UI smoke test
   - Push private `:sha-<commit>`, `:latest`, and `:amd64` tags to your private registry

### Step D: Pull & Run on `tr.iz.ci`
1. Log into your private registry once on `tr.iz.ci`:
   ```bash
   ssh tr.iz.ci
   docker login  # (or docker login <your-acr>.azurecr.io)
   ```
2. Update `MD_IMAGE` in `~/remote-ai/.env` to point at your private registry image (e.g. `MD_IMAGE=docker.io/<user>/duman-office:latest` or `<name>.azurecr.io/duman-office:latest`).
3. Pull and restart:
   ```bash
   cd ~/remote-ai && docker compose pull && docker compose up -d
   ```

---

## 4. Clean Up GitHub After Migrating

Once Azure Repos + Azure Pipelines + `tr.iz.ci` pull are verified:
1. Delete the old GHCR package at **GitHub → Profile → Packages → `duman-office` → Package settings → Delete this package**.
2. Delete or archive the old GitHub repository (`Ferohers/transition`).
