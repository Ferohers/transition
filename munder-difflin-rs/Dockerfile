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
RUN npm install -g --no-audit --no-fund @opencode/cli-linux-x64-baseline@2.4.3 \
    && install -D /usr/local/lib/node_modules/@opencode/cli-linux-x64-baseline/bin/opencode /out/opencode \
    && /out/opencode --version

FROM node:22-bookworm-slim AS web_build
WORKDIR /web
COPY web/package.json web/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY web/tsconfig.json web/vite.config.ts web/vite.next.config.ts web/next.html ./
COPY web/src ./src
RUN npm run typecheck && npm run build

FROM debian:bookworm-slim
LABEL org.opencontainers.image.title="Duman Office"
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       bash ca-certificates chromium curl fontconfig fonts-noto-cjk git \
       libstdc++6 openssh-client unzip zip \
    && rm -rf /var/lib/apt/lists/*

COPY --from=uv /uv /uvx /usr/local/bin/
COPY --from=node_tools /usr/local/bin/node /usr/local/bin/node
COPY --from=node_tools /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/npm
COPY --from=node_tools /out/opencode /usr/local/bin/opencode
RUN ln -sf /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && ln -sf /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx \
    && node --version && npx --version && opencode --version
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

RUN set -eu; \
    temp="$(mktemp -d)"; \
    curl -fsSL --retry 3 \
      https://github.com/google-antigravity/antigravity-cli/releases/download/1.5.22/agy_cli_linux_x64.tar.gz \
      -o "$temp/agy.tar.gz"; \
    echo "20bb40340b92eaa59adac40b4b7afa02da0d10eed87faeac46d89bea009c648b  $temp/agy.tar.gz" | sha256sum -c -; \
    tar -xzf "$temp/agy.tar.gz" -C "$temp" antigravity; \
    install "$temp/antigravity" /usr/local/bin/agy; \
    opencode --version | grep -F '2.4.3'; \
    agy --version | grep -F '1.5.22'; \
    rm -rf "$temp"

RUN useradd --uid 10001 --create-home --shell /bin/bash office \
    && install -d -o office -g office -m 0700 \
       /home/office/workspace /home/office/.local /home/office/.local/share \
       /home/office/.local/share/munder-difflin-rs

COPY --from=build /out/md-server /usr/local/bin/md-server
COPY --chmod=a+rX web /opt/munder-difflin/web
COPY --from=web_build --chmod=a+rX /web/dist-next /opt/munder-difflin/web/dist-next
COPY --chmod=a+rX resources /opt/munder-difflin/resources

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
