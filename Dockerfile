# ── Stage 1: Build & AOT Compile ──────────────────────────────────────
FROM oven/bun:1.5.0-slim@sha256:87bb0c95059d336a4f0eeb75385e4035a6027e7323ac0d91587c2fa83e44123d AS builder
WORKDIR /app

ARG BUN_CONFIG_REGISTRY
ENV BUN_CONFIG_REGISTRY=${BUN_CONFIG_REGISTRY}

COPY package.json bun.lock ./
RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun install --frozen-lockfile

COPY . .

ENV NEXT_TELEMETRY_DISABLED=1 \
    NODE_ENV=production \
    AUTH_SECRET=build-placeholder

RUN bun run build \
    && cp -a .next/static .next/standalone/.next/static \
    && cp -a public .next/standalone/public \
    && mkdir -p .next/standalone/scripts \
    && cp scripts/container-main.ts .next/standalone/scripts/container-main.ts \
    && cd .next/standalone \
    && bun build --compile --aot --trim \
        --external sharp \
        --no-compile-autoload-dotenv \
        --no-compile-autoload-bunfig \
        ./scripts/container-main.ts ./server.js $(find .next/server -name '*.js' | sort) \
        --asset .next \
        --asset public \
        --outfile /app/neo

# ── Stage 2: Distroless Runtime ───────────────────────────────────────
FROM gcr.io/distroless/cc-debian13:nonroot@sha256:147226966a55b5d45e282d5c504872f2b0abcc2ef2a3a7eba44f8e175f872bdd AS runtime
WORKDIR /app

ENV NODE_ENV=production \
    PORT=7026 \
    HOSTNAME=0.0.0.0

COPY --from=builder /app/neo /app/neo

USER 65532:65532
EXPOSE 7026

HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
    CMD ["/app/neo", "--healthcheck"]

ENTRYPOINT ["/app/neo"]
