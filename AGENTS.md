# Neo

Web authenticator (Next.js/React, TS 7, Basalt, Serwist; D1 over HTTP; optional `worker/` OTP/favicon service) for TOTP secrets, imports, and backups.
Docs: [README](README.md) · [Docs](docs/README.md) · [Backup](docs/02-backup-consolidation.md) · [Quality](docs/06-system1-quality-migration.md) · [Retrospective](Retrospective.md)

## Commands & Pitfalls

- Install root + `worker/` (`bun install --cwd worker --frozen-lockfile`) before `bun run typecheck`.
- Toolchain: Bun `1.5.0` native (`bun check --no-script`, `bun lint --no-script`, `bun fmt --check --no-script`, `bun test`) + `.githooks/` (`git config core.hooksPath .githooks`).
- Root `devDependencies` intentionally keeps `typescript` because `next build` checks for it (`verify-typescript-setup.js`); `S1` uses `bun check --no-script`, and `worker/` `cf workers types` still requires Node `>=22.18.0`.
- Dev (`https://neo.dev.hexly.ai`, `:7026`) uses `.env.local` (Worker: `worker/cloudflare.config.ts`) + README's 4 SQL files in order.
- E2E (`bun run test:e2e`, `bun run test:e2e:pw`) uses `E2E_SKIP_AUTH=true` + memory store; no D1 creds.
- Run `bun run build` after TS/Next/bundler upgrades; typecheck misses path resolution and Next/Webpack/Serwist output.
- Keep `--webpack` on `dev` and `build`: production bundles the Service Worker via `@serwist/next` (`@serwist/webpack-plugin`), and TS 7.0 removed `baseUrl` so `next.config.ts` maps the `@` alias explicitly for Webpack; do not drop `--webpack` without migrating Service Worker bundling.

## Invariants

- Google OAuth + `ALLOWED_EMAILS` gate D1 records (empty list rejects all logins); never test against real user OTP secrets.
- Base32 secrets are server-readable and AES-GCM ZIPs use a D1 key; never claim E2E encryption or a full offline vault.
- Keep TOTP alg/digits/period, import dedup, recycle-bin vs permanent delete, and Backy scope; HOTP fields don't imply UI HOTP.
- `worker/` is versioned/deployed separately; keep D1 rate-limit schema, strip legacy cron config (no scheduled handler).
- MVVM: `models/` own OTP/import/backup, `viewmodels/` have no View/DOM, `actions/`/`app/` orchestrate; `lib/db/`, `drizzle/`, `migrations/` own D1.
- Keep trigger-only `useEffect` deps (plain comment; `app/layout.tsx` uses `eslint-disable-next-line react/no-danger`); never kill foreign processes; keep fake-key injection in `bun run check:hooks`.
- CD: `pipeline.yml` runs `quality` then D1–D5 Docker (`ghcr.io/nocoo/neo` -> jp4) on `main`/`deploy=true`; migrate D1 first, deploy `worker/` solo.
- For `/api/live` and monitoring setup, use `system1-live` (`D` class Docker with D1 HTTP `SELECT 1 AS ok` + 2s deadline; excluded from `proxy.ts`).

## Quality Exceptions

Follows `system1-quality` ([quality-slots.yml](.github/workflows/quality-slots.yml), `scripts/quality/slot-status.json`).

- `L2 Runtime`: `N/A` (mocked-`Env` Worker tests = `L1`); `P1`: prod Docker `/api/live`; `L1`: Bun LCOV aggregate >=90% lines/funcs (Views exempt) via `base-ci` `bun-test` `lcov_gate.ts` (`source-globs`/`exclude-globs`).
- Bun LCOV gaps: emits no `BRF`/`BRH` branch records (branches reported `N/A`), ignores `/* v8 ignore */`, and omits unimported files unless checked via `source-globs`.
- `bun lint`/`bun fmt` gaps vs Biome: no `css/*`, `html/*`, `performance/noDelete`, or `security/noSecrets` (covered by G1 `gitleaks`).

## Resources & Isolation

| Lane  | Endpoint / State     | Boundary                  |
| ----- | -------------------- | ------------------------- |
| Dev   | `:7026` (D1)         | Persistent; no fixtures   |
| L3/L4 | `:17026` / `:27026`  | Memory; fail if occupied  |
| Prod  | `neo.hexly.ai` (jp4) | Read-only unless approved |

- Lanes use `.next-e2e`/`.next-e2e-pw`; future D1 tests need local Miniflare, never remote `-test` DBs.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
