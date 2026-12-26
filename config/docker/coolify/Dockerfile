FROM rust:1-bookworm AS rust
FROM node:24-bookworm AS build
ENV CI=true ORCA_BACKGROUND_LAUNCH=1 HUSKY=0 \
    RUSTUP_HOME=/usr/local/rustup CARGO_HOME=/usr/local/cargo \
    PATH="/usr/local/cargo/bin:${PATH}"
COPY --from=rust /usr/local/rustup /usr/local/rustup
COPY --from=rust /usr/local/cargo/bin /usr/local/cargo/bin
RUN apt-get update && apt-get install -y --no-install-recommends musl-tools python3 \
    && rustup target add "$(uname -m)-unknown-linux-musl"
WORKDIR /src
COPY package.json ./
RUN npm install -g "$(node -p "require('./package.json').packageManager.split('+')[0]")"
COPY . .
RUN pnpm install --frozen-lockfile --ignore-scripts && pnpm rebuild bun && pnpm run build:packages
RUN pnpm -C mobile install --frozen-lockfile && pnpm run build:mobile-web
ARG SOURCE_COMMIT
RUN ORCA_CONTAINER_BUILD=1 ORCA_BUILD_SOURCE_COMMIT="$SOURCE_COMMIT" pnpm run build:orcad
# Web skill links target stablyai/orca, so pin the upstream revision of the bundled skills.
RUN ORCA_BUILD_SOURCE_COMMIT=a51d6e5e6ec77147cbb9ee293ab82c342f8c80a7 pnpm run build:web

FROM node:24-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates curl git openssh-client procps ripgrep tini \
    && rm -rf /var/lib/apt/lists/*
COPY --from=build /src/out/orcad /opt/orca/server
COPY --from=build /src/out/runtimes /opt/orca/runtimes
COPY --from=build /src/out/web /opt/orca/web
COPY docs/bots/ /opt/orca/docs/bots/
COPY src/shared/bot-soul.ts /opt/orca/src/shared/
COPY config/docker/coolify/sync-souls.mjs config/docker/coolify/bot-models.mjs /opt/orca/config/docker/coolify/
RUN runtime="/opt/orca/runtimes/node-$(cat /opt/orca/server/.runtime-node)/bin/node" \
    && test -x "$runtime" \
    && ln -s "$runtime" /usr/local/bin/orca-node \
    && printf '%s\n' '#!/bin/sh' 'exec orca-node /opt/orca/server/out/cli/index.js "$@"' > /usr/local/bin/orca \
    && printf '%s\n' '#!/bin/sh' 'set -e' '/usr/local/bin/node /opt/orca/config/docker/coolify/sync-souls.mjs' 'exec orca-node /opt/orca/server/orcad-server.js --bind 0.0.0.0 --port 6768 --no-pairing --web-client-root /opt/orca/web' > /usr/local/bin/orca-web \
    && chmod 755 /usr/local/bin/orca /usr/local/bin/orca-web
ENV HOME=/home/node ORCA_BACKGROUND_LAUNCH=1 \
    ORCA_USER_DATA=/home/node/.config/orca ORCA_USER_DATA_PATH=/home/node/.config/orca \
    NPM_CONFIG_PREFIX=/home/node/.local PATH="/home/node/.local/bin:${PATH}"
USER node
WORKDIR /home/node
RUN set -eu; \
    export HOME="$(mktemp -d)"; \
    export ORCA_USER_DATA="$HOME/profile" ORCA_USER_DATA_PATH="$HOME/profile"; \
    mkdir -p "$HOME/.orca/bots/probe"; \
    printf '%s\n' '{"id":"probe","name":"Development"}' > "$HOME/.orca/bots/probe/bot.json"; \
    /usr/local/bin/node /opt/orca/config/docker/coolify/sync-souls.mjs; \
    grep -q '/opt/orca/docs/bots/WORKFLOW.md' "$HOME/.orca/bots/probe/SOUL.md"; \
    printf '%s\n' 'local edit' > "$HOME/.orca/bots/probe/SOUL.md"; \
    orca-web & pid=$!; \
    trap 'kill "$pid" 2>/dev/null || true' EXIT; \
    curl -fsS --retry 20 --retry-delay 1 --retry-connrefused http://127.0.0.1:6768/web-index.html -o "$HOME/index"; \
    cmp "$HOME/index" /opt/orca/web/web-index.html; \
    grep -qx 'local edit' "$HOME/.orca/bots/probe/SOUL.md"; \
    orca pair --address wss://orca.example.com > "$HOME/offer"; \
    grep -q 'https://orca.example.com/web-index.html#pairing=' "$HOME/offer"; \
    kill "$pid"; wait "$pid" || true; trap - EXIT; rm -rf "$HOME"
EXPOSE 6768
HEALTHCHECK --interval=30s --timeout=5s --start-period=45s --retries=3 \
    CMD curl -fsS http://127.0.0.1:6768/web-index.html -o /dev/null || exit 1
ENTRYPOINT ["/usr/bin/tini", "--"]
CMD ["/usr/local/bin/orca-web"]
