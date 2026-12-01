# syntax=docker/dockerfile:1
FROM rust:1.100-bookworm AS build
WORKDIR /src
COPY Cargo.toml Cargo.lock ./
COPY crates ./crates
RUN --mount=type=cache,target=/usr/local/cargo/registry \
    --mount=type=cache,target=/src/target \
    cargo build --locked --release -p md-server \
    && install -D target/release/md-server /out/md-server

FROM ghcr.io/astral-sh/uv:0.13.10 AS uv

FROM node:22-bookworm-slim AS node_tools
RUN npm install -g --no-audit --no-fund @openai/codex@0.172.0 \
    && codex --version

FROM debian:bookworm-slim
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       bash ca-certificates chromium curl git libstdc++6 openssh-client unzip zip \
    && rm -rf /var/lib/apt/lists/*

COPY --from=uv /uv /uvx /usr/local/bin/
COPY --from=node_tools /usr/local/bin/node /usr/local/bin/node
COPY --from=node_tools /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -sf /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && ln -sf /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx \
    && ln -sf /usr/local/lib/node_modules/@openai/codex/bin/codex.js /usr/local/bin/codex \
    && node --version && npx --version && codex --version
ENV UV_PYTHON_INSTALL_DIR=/opt/uv/python \
    UV_TOOL_DIR=/opt/uv/tools \
    UV_TOOL_BIN_DIR=/usr/local/bin \
    UV_NO_CACHE=1
RUN uv tool install mempalace==3.3.5 --python 3.10

# Keep this in sync with the pinned release in routes_browser.rs.
RUN set -eu; \
    temp="$(mktemp -d)"; \
    curl -fsSL --retry 3 \
      https://github.com/vercel-labs/agent-browser/releases/download/v0.45.0/agent-browser-linux-x64 \
      -o "$temp/agent-browser"; \
    echo "5eff2baaabb337ec728e4571ccfb228ad1fb6babce529fcaf7a6062fcdec6087  $temp/agent-browser" | sha256sum -c -; \
    install "$temp/agent-browser" /usr/local/bin/agent-browser; \
    agent-browser --version; \
    rm -rf "$temp"

# The v1 engine matches the app's OpenCode hook and session integration.
RUN set -eu; \
    temp="$(mktemp -d)"; \
    curl -fsSL --retry 3 \
      https://github.com/anomalyco/opencode/releases/download/v1.19.6/opencode-linux-x64-baseline.tar.gz \
      -o "$temp/opencode.tar.gz"; \
    echo "8443113b3f3dfebf8b0fa91c4377e5519a62b9231732d9344a5df001e4a852b3  $temp/opencode.tar.gz" | sha256sum -c -; \
    tar -xzf "$temp/opencode.tar.gz" -C "$temp"; \
    install "$temp/opencode" /usr/local/bin/opencode; \
    curl -fsSL --retry 3 https://antigravity.google/cli/install.sh -o "$temp/install-agy.sh"; \
    HOME="$temp" bash "$temp/install-agy.sh"; \
    install "$temp/.local/bin/agy" /usr/local/bin/agy; \
    rm -rf "$temp"

RUN useradd --uid 10001 --create-home --shell /bin/bash office \
    && install -d -o office -g office -m 0700 \
       /home/office/workspace /home/office/.local /home/office/.local/share \
       /home/office/.local/share/munder-difflin-rs

COPY --from=build /out/md-server /usr/local/bin/md-server
COPY web /opt/munder-difflin/web
COPY resources /opt/munder-difflin/resources
RUN chmod -R a+rX /opt/munder-difflin

ENV HOME=/home/office \
    LANG=C.UTF-8 \
    LC_CTYPE=C.UTF-8 \
    MD_DATA_DIR=/home/office/.local/share/munder-difflin-rs \
    MD_WEB_DIR=/opt/munder-difflin/web \
    MD_RESOURCES_DIR=/opt/munder-difflin/resources \
    MD_AGENT_BROWSER=/usr/local/bin/agent-browser \
    MD_CHROMIUM=/usr/bin/chromium \
    MD_PORT=3110 \
    PATH=/home/office/.local/bin:/usr/local/bin:/usr/bin:/bin
WORKDIR /home/office
USER office
EXPOSE 3110
HEALTHCHECK --interval=5s --timeout=3s --start-period=15s --retries=8 \
    CMD curl -fsS "http://127.0.0.1:${MD_PORT}/health" >/dev/null || exit 1
ENTRYPOINT ["/usr/local/bin/md-server"]
