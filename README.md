# Duman Office (`rust-transition`)

> **All Rights Reserved.**
>
> **Proprietary & Restricted Software — No License Granted.**
> Viewing or accessing this repository does not grant permission to copy, modify, redistribute, host, or use any part of this codebase. See [LICENSE](./LICENSE) for full terms.

## Anti-Scraping & No-AI-Training Notice

All rights are expressly reserved against automated scraping, crawling, text and data mining (TDM), and artificial intelligence training (including an express opt-out under **Article 4(3) of EU Directive 2019/790** and equivalent laws worldwide).

- **No AI / ML Training:** You may **not** scrape, collect, ingest, or use any source code, prompts, skills, configurations, assets, or documentation in this repository to train, fine-tune, evaluate, or distill any machine learning or generative AI model.
- **No Automated Crawling:** Machine-readable opt-outs are declared in [robots.txt](./robots.txt) and [LICENSE](./LICENSE).
- **No Redistribution or Commercial Use:** All copying, redistribution, hosting, or derivative works require prior written permission from the copyright holder.

## Repository Layout

- `rust-transition/` — Rust workspace (`md-core`, `md-db`, `md-git`, `md-hive`, `md-integrations`, `md-providers`, `md-pty`, `md-server`), web UI (`web/`), deployment manifests (`deployment/`), and `Dockerfile`.
- `azure-pipelines.yml` & `.azure/` — Manual Azure source and image pipelines. Azure and GitHub Actions share the Office checks and publish to separate registries.
- `AGENTS.md` & `rust-transition/AGENTS.md` — Entry point and engineering contract.

## Quick start with Docker Compose

Use the included [compose.yaml](rust-transition/deployment/compose.yaml) on a
Linux AMD64 machine with Docker Compose and access to the Duman Office image.
If the image pull is denied, run `docker login ghcr.io` with an account that
can read the package.

**First launch** — From the repository root, run the following commands.

```sh
cd rust-transition/deployment
umask 077
test -e .env || cp .env.example .env
sudo install -d -m 0700 -o 10001 -g 10001 ./office-home ./office-home/workspace
docker compose config --quiet
docker compose pull app
docker compose up -d --wait app
```

Open **[http://127.0.0.1:3110](http://127.0.0.1:3110)** on the Docker host and
follow the setup prompts. If port 3110 is busy, change `MD_HOST_PORT` in
`.env`, rerun `docker compose up -d --wait app` and use the new port.

Compose mounts `./office-home` at `/home/office` inside the container. The
directory setup gives the app user (UID 10001) access to its files. Keep this
folder to preserve your workspace and settings.

**Everyday commands** — Run these from `rust-transition/deployment`.

| Action | Command |
| --- | --- |
| Stop Office | `docker compose stop app` |
| Start Office again | `docker compose up -d --wait app` |
| Check health | `docker compose ps app` |
| Follow logs | `docker compose logs -f app` |

The app listens on the host's loopback address. For access from another
computer, follow the [SSH tunnel instructions](rust-transition/deployment/README.md#initial-host-setup).

---

*All Rights Reserved. Unauthorized use, copying, scraping, or AI model training is strictly prohibited.*
