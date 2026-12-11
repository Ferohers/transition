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
RUN npm install -g --no-audit --no-fund @opencode/cli-linux-x64-baseline@2.5.1 \
    && install -D /usr/local/lib/node_modules/@opencode/cli-linux-x64-baseline/bin/opencode /out/opencode \
    && /out/opencode --version

FROM debian:bookworm-slim
LABEL org.opencontainers.image.title="Duman Office"
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       bash ca-certificates curl fontconfig fonts-noto-cjk git libasound2 \
       libdbus-glib-1-2 libgtk-3-0 libstdc++6 libx11-xcb1 libxt6 \
       openssh-client tzdata unzip xz-utils zip \
    && rm -rf /var/lib/apt/lists/*

# Firefox 150 or newer is required by the pinned agent-browser BiDi adapter.
RUN set -eu; \
    temp="$(mktemp -d)"; \
    curl -fsSL --retry 3 \
      https://archive.mozilla.org/pub/firefox/releases/161.0.1/linux-x86_64/en-US/firefox-161.0.1.tar.xz \
      -o "$temp/firefox.tar.xz"; \
    echo "9ea2b36e5d7e5d2b73893d632dee3a74a6d3f35216a2f609b938cb1a8f5f91e9  $temp/firefox.tar.xz" | sha256sum -c -; \
    tar -xJf "$temp/firefox.tar.xz" -C /opt; \
    install -d /opt/firefox/distribution; \
    printf '%s\n' '{"policies":{"RequestedLocales":["en-US"],"Preferences":{"intl.accept_languages":{"Value":"en-US,en","Status":"locked"}}}}' \
      > /opt/firefox/distribution/policies.json; \
    ln -s /opt/firefox/firefox /usr/local/bin/firefox; \
    rm -rf "$temp"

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

# Versioned aliases match the exact package spec used by the Office catalog.
ENV MD_BUNDLED_MCP_DIR=/opt/munder-difflin/mcp-bin
RUN --mount=type=cache,target=/root/.npm set -eu; \
    time_pkg=mcp-server-time@2026.10.10; \
    fetch_pkg=mcp-server-fetch@2026.10.10; \
    thinking_pkg=@modelcontextprotocol/server-sequential-thinking@1.0.0; \
    context_pkg=@upstash/context7-mcp@4.4.1; \
    node_dir=/opt/munder-difflin/mcp-node; \
    uv tool install "mcp-server-time==${time_pkg##*@}" --python 3.12 \
      --with "mcp-server-fetch==${fetch_pkg##*@}" --with-executables-from mcp-server-fetch; \
    npm install --prefix "$node_dir" --no-audit --no-fund "$thinking_pkg" "$context_pkg"; \
    install -d "$MD_BUNDLED_MCP_DIR/@modelcontextprotocol" "$MD_BUNDLED_MCP_DIR/@upstash"; \
    ln -s /usr/local/bin/mcp-server-time "$MD_BUNDLED_MCP_DIR/$time_pkg"; \
    ln -s /usr/local/bin/mcp-server-fetch "$MD_BUNDLED_MCP_DIR/$fetch_pkg"; \
    ln -s "$node_dir/node_modules/.bin/mcp-server-sequential-thinking" "$MD_BUNDLED_MCP_DIR/$thinking_pkg"; \
    ln -s "$node_dir/node_modules/.bin/context7-mcp" "$MD_BUNDLED_MCP_DIR/$context_pkg"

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
      https://github.com/google-antigravity/antigravity-cli/releases/download/1.5.27/agy_cli_linux_x64.tar.gz \
      -o "$temp/agy.tar.gz"; \
    echo "7265b9b1ce68fce4e5b29e12bcfbb2c67a04c675d5b1f7698ed6d693e93422d2  $temp/agy.tar.gz" | sha256sum -c -; \
    tar -xzf "$temp/agy.tar.gz" -C "$temp" antigravity; \
    install "$temp/antigravity" /usr/local/bin/agy; \
    opencode --version | grep -F '2.5.1'; \
    agy --version | grep -F '1.5.27'; \
    rm -rf "$temp"

RUN useradd --uid 10001 --create-home --shell /bin/bash office \
    && install -d -o office -g office -m 0700 \
       /home/office/workspace /home/office/.local /home/office/.local/share \
       /home/office/.local/share/munder-difflin-rs

COPY --from=build /out/md-server /usr/local/bin/md-server
COPY --chmod=a+rX web /opt/munder-difflin/web
COPY --chmod=a+rX resources /opt/munder-difflin/resources

ENV HOME=/home/office \
    LANG=C.UTF-8 \
    LC_CTYPE=C.UTF-8 \
    MD_DATA_DIR=/home/office/.local/share/munder-difflin-rs \
    MD_WEB_DIR=/opt/munder-difflin/web \
    MD_RESOURCES_DIR=/opt/munder-difflin/resources \
    MD_AGENT_BROWSER=/usr/local/bin/agent-browser \
    MD_FIREFOX=/opt/firefox/firefox \
    MD_PORT=3110 \
    PATH=/home/office/.local/bin:/usr/local/bin:/usr/bin:/bin
WORKDIR /home/office
USER office
EXPOSE 3110
HEALTHCHECK --interval=5s --timeout=3s --start-period=15s --retries=8 \
    CMD curl -fsS "http://127.0.0.1:${MD_PORT}/health" >/dev/null || exit 1
ENTRYPOINT ["/usr/local/bin/md-server"]
