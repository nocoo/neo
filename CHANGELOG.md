# Changelog

All notable changes to this project will be documented in this file.

## [1.3.20] - 2027-01-02

### Changed

- Upgrade `@nocoo/basalt` from `^3.10.0` to `^3.10.5` and align the mobile Safari shell: light/dark L0 `viewport.themeColor` (`#f2f2f2` / `#131313`), root `html` L0 background and `min-height: 100%`, SSR-safe `hidden md:flex` desktop `Sidebar`, persistent `SidebarDrawer` with `md:hidden` menu trigger, direct-child `ContentIsland` inside `AppMain`, built-in `<Toaster />` safe-area offsets, and `dvh` viewport sizing on `/offline` and `/not-found` (#623).
- Upgrade `@playwright/test` to `1.66.1`, `typescript` to `7.1.2`, and security overrides (`minimatch`, `glob`, `ws`) (#619, #621).

### Fixed

- Add `--basalt-safe-*` safe-area positioning to the fixed bottom PWA install prompt, add explicit `grid-cols-1` and `min-w-0` to responsive card/skeleton grids, and wrap narrow-viewport action rows in Backup and Settings views to prevent `320px` mobile horizontal overflow (#623).
- Load `DM Sans` as a variable font (#619).

## [1.3.19] - 2026-12-29

### Fixed

- Align `/api/live` with `system1-live`: add `Cache-Control: no-store`, `Content-Type: application/json; charset=utf-8`, `X-Robots-Tag: noindex`, `X-Content-Type-Options: nosniff`, required D1 HTTP `SELECT 1 AS ok` probe bounded by a shared 2,000 ms deadline (`AbortSignal.timeout` + `withDeadline`), fail-closed `503` with `status: "down"` and `checks.db` when D1 is unconfigured or failing, and structured `console.error` only on failure.

### Changed

- Exclude `/api/live` from Next.js `proxy.ts` matcher, update `P1: Package` smoke test to verify fail-closed `503` without D1 credentials, and expand `pipeline.yml` production verify step to assert `/api/live` headers, version, and `checks.db == "ok"`.

## [1.3.18] - 2026-12-27

### Changed

- Migrate production container image to Bun 1.5 AOT single-binary compilation on `gcr.io/distroless/cc-debian13:nonroot` (`USER 65532:65532`) with built-in `--version` and `--healthcheck` CLI entrypoint (`scripts/container-main.ts`) and `HEALTHCHECK`.
- Disable runtime `/_next/image` transcoding (`images: { unoptimized: true }`) with `--external sharp` and set `cacheMaxMemorySize: 0` in `next.config.ts`.
- Switch production deploy verification in `pipeline.yml` from `bun -e` to `/app/neo --healthcheck`, and expand `P1: Package` smoke checks in `quality-slots.yml` to verify `--read-only --cap-drop ALL`, `--version`, `--healthcheck`, `/`, `/_next/static/*`, `/sw.js`, `/manifest.webmanifest`, and logo assets.

## [1.3.17] - 2026-12-20

### Changed

- Bump `next` from `16.5.0` to `16.5.3` (#616).
- Document the `@serwist/next` `--webpack` and TS 7.0 `@` alias constraint in `AGENTS.md`.

## [1.3.16] - 2026-12-20

### Changed

- Upgrade `@nocoo/basalt` from `3.6.5` to `3.7.0`.
- Remove the `[data-slot="sheet-close"]` CSS hide workaround from `app/globals.css` (Basalt 3.7.0 `SidebarDrawer` defaults to `showCloseButton={false}`) while keeping `SidebarToggle mode="dismiss"`.
- Simplify `components/sidebar.tsx` to structured `SidebarItem` rows inside `SidebarGroup`, removing the manual `railCollapsed` / `Tooltip` / `SidebarIconItem` branch.

## [1.3.15] - 2026-12-19

### Changed

- Migrate root and `worker/` to Bun `1.5.0` native tooling (`bun check`, `bun lint`, `bun fmt`, and `bun test`), replacing Biome, Vitest, `@typescript/native-preview`, and Husky with `bunfig.toml` and `.githooks/`, and bumping `@types/bun` to `1.5.0`.
- Update CI workflows to `nocoo/base-ci` `v2026.28` with Bun `1.5.0`.
- Upgrade `Dockerfile` base images across all stages from `oven/bun:1.4.4` to `oven/bun:1.5.0`.

## [1.3.14] - 2026-12-18

### Changed

- Bump `nocoo/base-ci` pins to `v2026.27` and CI Node.js to `26.15.1` (CVE-2026-143945).

## [1.3.13] - 2026-12-18

### Changed

- Simplify the sign-in `LoginBadge` card by removing the redundant footer and updating the status label to `Google OAuth`.

## [1.3.12] - 2026-12-18

### Changed

- Upgrade `@nocoo/basalt` to `3.6.5` and adopt its `LoginBadge` component on the sign-in screen.
- Migrate `worker/` deployment and types from `wrangler` to Cloudflare CLI (`cf` 1.0.0).
- Migrate CI to unified `pipeline.yml` pinned to `base-ci` `v2026.25`, switch production deploy to zero-secret Tailscale SSH, tighten `.dockerignore`, enforce 90/85 L1 view-excluded coverage thresholds, and normalize `AGENTS.md` to v3.
- Upgrade `next` 16.4.5 → 16.5.0, `@serwist/next` & `serwist` 9.5.13 → 9.6.0, `vitest` & `@vitest/coverage-v8` 5.1.0 → 5.1.2, `@playwright/test` 1.65.0 → 1.66.0, `@biomejs/biome` 2.6.6 → 2.6.11, `vite` 8.1.6 → 8.1.7, `postcss` 8.5.32 → 8.5.35, `tailwind-merge` 3.7.0 → 3.7.3, `fflate` `^0.8.3` → `0.8.4`, `glob` 14.0.3 → 14.0.6, `minimatch` 11.0.2 → `^11.0.10`, `ws` `^8.21.0` → `^8.23.0`, `semver` `^7.8.6`, and dev tooling (`@vitejs/plugin-react`, `fake-indexeddb`, `@types/bun`, `@types/node`, `@types/react`).

### Fixed

- Hide duplicate sheet close button inside mobile `SidebarDrawer`.

## [1.3.11] - 2026-11-18

### Changed

- Migrate to `@nocoo/basalt` 3.5.1: UI imports come from `@nocoo/basalt/components/*` and `@nocoo/basalt/icons`; the local shadcn copies in `components/ui/` and the `lucide-react` dependency are removed.
- Bump Next.js 16.4.3 → 16.4.5.
- Waive the `picomatch` advisory GHSA-fc5q-39xc-vjpf in the G2 scan until 2026-12-18 (no upstream fix; dev-only dependency).

### Fixed

- Prevent mobile search and PWA banner overflow; keep the mobile search input shrinkable.
- Return focus to the opener after the delete-confirm dialog closes.

## [1.3.10] - 2026-11-10

### Changed

- Bump `@playwright/test` 1.64.1 → 1.65.0, `vitest` and `@vitest/coverage-v8` 5.0.5 → 5.1.0, `tailwindcss` and `@tailwindcss/postcss` 4.3.3 → 4.3.5, `@types/node` 26.6.5 → 26.6.6, `lucide-react` 1.61.0 → 1.70.0, `@biomejs/biome` 2.6.2 → 2.6.6.
- Run the full L1 pre-commit on every commit.

## [1.3.9] - 2026-10-31

### Changed

- Bump PostCSS 8.5.31 → 8.5.32 (#554).
- Pin transitive `minimatch@11.0.2` and `glob@14.0.3` via root overrides for G2 (GHSA-g3hv-75wg-m249, GHSA-3g3m-2fjr-6pw4).

## [1.3.8] - 2026-10-27

### Changed

- Move production Docker CD deploy target from jp2 `/opt/neo` to jp4
  `/data/neo`; release remote verify probes `/api/live` inside the container.

## [1.3.7] - 2026-10-26

### Changed

- Release deploy to jp2 joins Tailscale via workload identity federation (WIF)
  before SSH, matching the ellie production setup.

## [1.3.6] - 2026-10-24

### Fixed

- Keep the sidebar brand mark at its 22px inset in both expanded and collapsed
  states, and reduce the identity row's bottom inset so the footer no longer
  floats above the edge.

## [1.3.5] - 2026-10-24

### Changed

- Upgrade `@nocoo/basalt` to 3.2.1 and rebuild the dashboard sidebar on its
  primitives: collapsible `SidebarGroup` sections, 38px `SidebarItem` rows,
  `SidebarUser` identity and a `Sheet` drawer that owns scroll locking and focus.
- Upgrade Next.js to 16.4.3.

## [1.3.2] - 2026-10-13

### Changed

- Release the Next.js 16.3.8 security update and the dependency patches merged since v1.3.1, including Sharp, PostCSS, source-map-js and Basalt 2.2.0.
- Update the development and Worker toolchain, and keep dependency hook checks read-only.

### Fixed

- Compare the application version with the authoritative package manifest in the version regression test instead of a duplicated release number.

## [1.3.1] - 2026-09-20

### Fixed

- **iOS 主屏幕兼容**：补充 Apple Web App 名称、capable 和默认状态栏声明；独立 viewport 使用 `viewport-fit=cover` 与现有紫色主题，保留页面缩放能力。
- **屏幕安全区**：顶栏、侧栏/移动抽屉、内容区底部、登录页边缘控件及通知定点避让刘海和 Home 指示条；不增加全局 body padding。桌面通知保留 24 px、移动端保留 16 px 的原始偏移。
- **移动端可用高度**：AppShell 使用动态视口高度，抽屉跟随容器高度；横屏安全区不会挤压折叠侧栏的控件宽度。
- **OTP 密钥规范化**：统一处理被验证器接受的密钥格式，保持生成与存储行为一致。

### Changed

- **安装图标重新导出**：沿用最新采用的 2048 px 带底纹方形母版，192/512 px PWA 图标统一为不透明 RGB；Apple touch 保持 180×180 RGB。完整保留源画布，交由系统处理圆角。
- **图标可复现校验**：现有 Pillow 导出脚本新增 `--check`，核对 Apple touch、PWA、favicon、UI 标志和 Open Graph 全部输出是否与当前母版一致。
- **近期依赖维护**：更新 Next.js 16.3.5、React 19.3.0、Basalt 2.1.8、Vitest 5.0.1 等已合入的依赖，并完善页面顶部链接与工具提示。

### Tests

- 补充 metadata、viewport、源图 SHA-256、PNG 尺寸/色彩模式、ICO 多尺寸及 manifest 引用检查。
- 增加测试账号登录后的 PWA 布局回归，覆盖手机横竖屏、Android 和桌面视口，以及零安全区/模拟刘海与 Home 指示条；本地 Chromium、WebKit 均通过，未做 iOS 真机测试。
- 浏览器测试使用现有测试登录与内存存储，显式清空真实 D1 凭据并拒绝复用占用端口的服务；保持 Web 四项覆盖率 ≥95.5%、Worker ≥95% 的门槛。

## [1.3.0] - 2026-09-05

全面接入 @nocoo/basalt 统一设计系统，重构 UI 组件与 AppShell 架构，更新全链路依赖。

### Added

- **@nocoo/basalt 2.0.3 深度集成**: 引入 BasaltProvider 与紫意 (Purple) 主题风格
- **Basalt UI 组件库接管**: Button, Avatar, Badge, Collapsible, Dialog, Tooltip, Toaster 全面迁移至 Basalt 原生及 re-export
- **Basalt Layout & Containers**: 接入 Basalt AppShell、AppHeader、ContentIsland 与 LayerCard，统一页面容器与视觉深度
- **版本号徽章 Mono 样式**: 站点 Sidebar 顶部版本号 Pill 统一采用 `font-mono font-medium` 规范呈现

### Changed

- **UI 依赖精简**: 移除已由 Basalt 覆盖的 `@radix-ui/*` (`avatar`, `collapsible`, `slot`, `tooltip`)、`class-variance-authority`、`next-themes` 与 `sonner`
- **登录界面视觉升级**: 对齐 Surety 登录卡片规范，重构垂直居中布局、边距比例及 OAuth 按钮层次
- **工具与设置页面重构**: Tools、Backup、Settings 模块迁移至 Basalt `LayerCard`
- **依赖批量升级**:
  - `next`: 16.3.4
  - `react` / `react-dom`: 19.2.8
  - `biome`: 2.5.12
  - `vitest`: 5.0.0 (root + worker)
  - `wrangler`: 4.129.0
  - `@cloudflare/workers-types`: 5.20260904.1
  - `lucide-react`: 1.41.0
  - `happy-dom`: 20.14.0
  - `playwright`: 1.63.0

### Fixed

- **主题 FOUC 消除**: 统一深色/浅色模式初始化流程，消除加载闪烁
- **Tailwind v4 utility 生成**: `globals.css` 添加 `@source` basalt 路径确保样式完整打包
- **侧边栏折叠双箭头修复**: `CollapsibleTrigger` 配合 `asChild` 正确透传
- **对话框 Surface Root 挂载**: 将 `data-basalt-surface-root` 修正挂载至 dialog panel 避免遮罩误渲染
- **骨架屏服务端渲染**: 移除 Skeleton 组件冗余 `"use client"` 指令

## [1.2.0] - 2026-07-19

TypeScript 7 上车, ESLint 全面退休, Biome 单一 lint/format 权威; Worker 首次纳入统一门禁。

### Changed

- **TypeScript 6.0.3 → 7.0.2** (root + worker), 加 `@typescript/native-preview` 作 Next 16 兼容 marker
- **Lint 引擎切换**: ESLint + `typescript-eslint` + `eslint-config-next` → **Biome 2.5.4** (与 pew 选型一致, 但 formatter 开启)
- **Biome formatter 全项目应用**: 一次性 `biome format --write` 覆盖 142 个文件, 后续变更由 lint-staged 自动 format
- **Worker 纳入 Biome + TS 门禁**: 之前完全绕过 lint/typecheck, 现在与 root 一体化 (18 个文件通过 biome, TS 7 严格通过)

### Fixed

- 所有 a11y/style/next 相关的 biome 报错 (10+ 处), 全部**正面修复**, 不依赖 disable:
  - 3 处 `<img>` → `next/image`
  - `<button>` type 缺失、`useSemanticElements` (`role="list"`→`<ul>`, `role="banner"`→`<header>`)
  - color picker 从 `role="radio"`+`aria-checked` 迁至 `<fieldset>/<legend>` + `aria-pressed`
  - loading skeleton 稳定 key, secret-card 键盘可用性 (`role=button` + `onKeyDown` + `tabIndex`)
- **搜索后键盘选择不重置** (SecretsView): `useEffect` deps 从 `[]` 恢复回 `[vm.searchQuery]`, 补测覆盖 rerender 场景; 加 `biome-ignore` 阻止 `useExhaustiveDependencies` 再次误"修复"
- **`next --webpack` build 崩溃** (TS 7 移除 `baseUrl` → next 丢 paths 别名): `next.config.ts` webpack hook 显式注册 `@/*` alias

### Infrastructure

- **pre-commit hook 大幅强化**:
  - lint-staged 串行前置 (writer), tsc + vitest 后置并行 (readers)
  - **tsc / vitest 在 `git checkout-index` 材料化的 INDEX 快照里跑**, 不再从工作树读, 杜绝"index 有错、工作树修好、hook 放过"的漏洞
  - 拆开 root / worker lockfile gate (worker 变更 → `bun install --cwd worker --frozen-lockfile`)
- **CI 升级**:
  - base-ci `v2026.5 → v2026.6` (修 `worker-tests + extra-install-dirs` 冲突)
  - `extra-install-dirs: "worker"` + `enable-worker: "true"` — 68 个 worker 测试上 CI
- **覆盖率阈值 95% → 95.5%** (branches / functions / lines / statements 四项同步), 补 branch 测试; 实际达标: 98.66% lines / 96.19% functions / 95.69% branches / 97.69% statements

### Dev experience

- 新增 `bun run format` (`biome format --write .`) 与 `bun run lint:fix` (`biome check --write ...`)
- root `typecheck` 现同步跑 worker typecheck (`tsc --noEmit && bun run --cwd worker typecheck`)
- 新增 `CLAUDE.md` retrospective, 记录本次升级 5 个教训 (build 必跑、biome autofix 需 review、hook 必须验 index、CI 需知子目录、review 通常需多轮)

### Notes

- Worker 独立版本号从 `0.2.3` → `0.2.4` (patch, 内部结构调整无 API 变更)
- 建议在本地 `rm -rf node_modules && bun install` 清一次陈旧依赖, 让 IDE TS server 切到 7.0.2

## [1.1.2] - 2026-06-08

Dependency maintenance — sweep all 18 outdated dependencies (7 major + 12 patch/minor).

### Changed

- **tailwindcss 3 → 4** — migrate to `@tailwindcss/postcss`, drop `autoprefixer`, replace `tailwindcss-animate` with `tw-animate-css`; theme tokens moved from `tailwind.config.ts` to `app/globals.css` via `@theme inline`; custom utilities rewritten as `@utility` blocks
- **lucide-react 0.x → 1.x** — brand icons removed in v1; extract `Github` via `createLucideIcon` into `components/icons/github.tsx`
- **typescript 5 → 6** (major)
- **eslint 9 → 10** (major)
- **lint-staged 16 → 17** (major)
- **@vitejs/plugin-react 5 → 6** (major)
- **@types/node 22 → 25** (major)
- 12 patch/minor bumps: `@radix-ui/react-*` (avatar/collapsible/slot/tooltip), `react` 19.2.6 → 19.2.7, `react-dom`, `@types/react`, `vitest` 4.1.6 → 4.1.8, `@vitest/coverage-v8`, `happy-dom`, `typescript-eslint`

## [1.1.1] - 2026-05-06

Test infrastructure cleanup — remove dead remote D1 test isolation code and wire in-memory ScopedDB for HTTP E2E.

### Changed

- **Remove remote D1 test isolation** — delete `d1-test-guard.ts`, `verify-test-bindings.ts`, `[env.test]` config, `_test_marker` migration, and all associated unit tests (408 lines removed)
- **In-memory E2E ScopedDB** — `getScopedDB()` returns process-local `E2eScopedDB` when `E2E_SKIP_AUTH=true`, eliminating all Cloudflare D1 dependencies for local testing
- **`/api/e2e/reset` endpoint** — clears in-memory storage between test runs (guarded by `isE2EMode()`)

### Fixed

- **L1 coverage gate** — enforce coverage thresholds in CI
- **Husky hooks** — make hook scripts executable

### Infrastructure

- **Coverage raised to 95%** across all metrics
- **Coverage config** aligned with pew best practices
- **HTML title** unified to "neo - 2FA Manager"

## [1.1.0] - 2026-04-28

Next.js 16 upgrade.

### Changed

- **Next.js 16.2.4** — bump `next` and `eslint-config-next` from 15.5.15 to 16.2.4 (`--webpack` flag retained for jose warning suppression and `@serwist/next` plugin compatibility)
- **proxy convention** — rename `middleware.ts` → `proxy.ts` and `middleware()` → `proxy()` per Next 16 deprecation
- **ESLint flat config** — drop `FlatCompat` shim and `@eslint/eslintrc`, wire `@next/eslint-plugin-next` directly with recommended + core-web-vitals rules

## [1.0.0] - 2026-04-04

First stable release. Full-featured 2FA authenticator with end-to-end encryption, PWA support, and comprehensive quality infrastructure.

### Added

- **Per-page loading skeletons** — all dashboard routes now show Basalt B-4 compliant skeleton UI during SSR loading

### Highlights (since 0.x series)

- **End-to-end encryption** — AES-GCM 256-bit encryption for all secrets
- **TOTP/HOTP support** — compatible with Google Authenticator, Authy, and other standard 2FA apps
- **PWA with offline support** — installable app with service worker and offline queue
- **Keyboard navigation** — full keyboard support with `⌘K` search and arrow key navigation
- **Import/Export** — support for Google Authenticator, Authy, and standard OTP URI formats
- **Backy integration** — encrypted cloud backup via Backy service
- **Six-dimension quality** — L1/L2/L3 + G1/G2 + D1 all passing (Tier S)

## [0.2.8] - 2026-04-04

Port migration and Basalt spec alignment.

### Changed

- **Port migration** — dev server ports migrated from 7042/17024/27042 to 7026/17026/27026 for consistency

### Fixed

- **B-5 color spec compliance** — dark mode `--input` luminance corrected from 12% to 18% per L3 interactive controls specification

## [0.2.7] - 2026-03-30

Keyboard navigation for secret cards.

### Added

- **Keyboard navigation for secret cards** — Arrow keys navigate the card grid from the search input (`⌘K`), Enter/Space copies OTP with flip animation, Escape returns to search. Column count adapts to responsive layout via ResizeObserver.

### Fixed

- **Selected card ring color** — keyboard-selected cards now use the theme purple ring (`ring-ring`) consistent with search input focus style, instead of white

## [0.2.6] - 2026-03-30

Playwright auth fix and full six-dimension quality verification.

### Fixed

- **Playwright auth setup** — previous setup silently skipped login because the custom sign-in page (`/`) only renders the Google OAuth button; now POSTs directly to the NextAuth credentials callback endpoint to obtain the JWT session cookie

### Test Coverage

- **49 test files**, **939 Vitest tests** passing
- **34 API E2E tests**, **40 Playwright E2E tests** — all passing
- Six-dimension quality gate: L1 ✅ L2 ✅ L3 ✅ G1 ✅ G2 ✅ D1 ✅ (**Tier S**)

## [0.2.5] - 2026-03-29

Bug fixes, dependency security patches, and UI polish.

### Fixed

- **ESM build breakage** — reverted `brace-expansion` override that caused `ERR_PACKAGE_PATH_NOT_EXPORTED` at build time
- **8 dependency CVEs** — resolved via targeted `overrides` in package.json (cookie, esbuild, picomatch, yaml)
- **Content page UI violations** — fixed B-4 spec issues across 13 files (page layouts, component consistency)

### Changed

- Removed dead `rounded-island` CSS variable and unused Tailwind `extend` entry

## [0.2.4] - 2026-03-29

Dashboard architecture overhaul and test isolation infrastructure.

### Added

- **D1 test isolation guards** — `d1-test-guard.ts` with `_test_marker` table validation, URL inequality check, and `verify-test-bindings.ts` pre-flight script (5 files, 390 lines)
- **README rewrite** — aligned with personal project documentation standard

### Changed

- **Gen 2 context architecture** — upgraded dashboard from prop-drilling to React Context pattern (B-2 spec); 13 files refactored, 662 insertions / 404 deletions

### Test Coverage

- **49 test files**, **939 Vitest tests** passing

## [0.2.3] - 2026-03-24

Recycle bin for soft-deleted secrets and Cmd+K search focus.

### Added

- **Recycle Bin** — soft-delete secrets instead of hard-delete; new `/dashboard/recycle` page with restore and permanent-delete actions
- **Cmd+K shortcut** — global keyboard shortcut to focus the search input on Secrets page, with visual `⌘K` badge
- **`useHotkey` hook** — reusable lightweight keyboard shortcut hook supporting Cmd (Mac) / Ctrl
- Database migration `0002_recycle_bin.sql` adding `deleted_at` column to secrets table
- Recycle Bin nav entry in sidebar under "Secret" group
- `useRecycleBinViewModel` following existing MVVM pattern
- Server actions: `getDeletedSecrets`, `restoreSecret`, `permanentDeleteSecret`, `emptyRecycleBin`

### Changed

- Delete confirmation dialog text updated from "This action cannot be undone" to "The secret will be moved to Recycle Bin"
- `ScopedDB.deleteSecret()` now performs soft-delete (`UPDATE SET deleted_at`) instead of hard `DELETE`
- All existing secret queries filter `deleted_at IS NULL` automatically

### Test Coverage

- **50 test files**, **976 Vitest tests** passing
- Added recycle bin viewmodel tests, server action tests, and ScopedDB recycle bin method tests

## [0.2.2] - 2026-03-23

Quality system upgrade to six-dimension architecture (L1/L2/L3 + G1/G2 + D1).

### Added

- **G1 Static Analysis** — `tsc --noEmit` type-check gate in pre-commit hook
- **G2 Security Gate** — `osv-scanner` (dependency CVEs) + `gitleaks` (secret detection) in pre-push hook
- **D1 Test Isolation** — `[env.test]` config in worker `wrangler.toml` with dedicated `neo-db-test` D1 instance
- Security scan script (`scripts/run-security.ts`) with Bun shell
- OSV-scanner config (`.osv-scanner.toml`) with known-exception allowlist

### Changed

- Promoted `@typescript-eslint/no-unused-vars` from `warn` to `error` for zero-tolerance lint
- Expanded coverage thresholds: `viewmodels/**` ≥90%, `actions/**` ≥85%, `lib/**` ≥80%
- Updated hook comments to quality system naming (L1/G1/L2/G2)

### Fixed

- Resolved all TypeScript strict-mode errors across 10+ test files (ActionResult narrowing, OtpAlgorithm literals, Date types, mock properties)
- Fixed 3 dependency CVEs: next→15.5.14, cookie/esbuild via overrides

### Test Coverage

- **47 test files**, **886+ Vitest tests** passing
- Quality tier upgraded from **B** to **S** (all six dimensions green)

## [0.2.1] - 2026-03-21

Test infrastructure hardening and UI polish.

### Fixed

- ESLint now ignores `public/sw.js` (Serwist build artifact) — resolves lint failure with `--max-warnings=0`
- Transparent border added to non-outline button variants
- Unified button sizes on backup page to `size="sm"`
- Hydration mismatch on sidebar `<aside>` element resolved
- Sidebar animation timing aligned with basalt spec (150ms)
- Logo jitter prevented during sidebar collapse/expand
- `transition-[width]` used instead of `transition-all` for sidebar animation

### Changed

- Removed Appearance and Language sections from settings page

### Test Coverage

- **47 test files**, **886 Vitest tests** passing
- Unit test coverage: **95.1% statements / 96.3% lines** (up from 83%)
- Added tests: auth-context, middleware, d1-client, ScopedDB, theme-toggle, dashboard layout VM
- Added catch-branch tests for backy, secrets, and settings viewmodel
- Excluded low-ROI thin wrappers from coverage targets

## [0.2.0] - 2026-03-20

Encrypted backup system overhaul, UI polish, and deployment hardening.

### Added

**Backup Consolidation**

- AES-GCM 256-bit encrypted ZIP archive model with fflate compression
- Backy integration model for off-site encrypted backup push
- Backup route handlers: download archive, push to Backy, restore from ZIP
- Encryption key management in Settings (generate, reveal, copy, regenerate)
- Backy webhook config with connection test and pull webhook key
- D1 legacy backup migration route with export banner
- Upload size and decompression limits on restore route

**UI Enhancements**

- Redesigned secrets page with responsive card grid layout
- 3D card flip animation on OTP copy
- Color column for secrets with color picker in edit dialog
- Alphabetical sorting of secrets by name
- Collapsible sidebar nav groups with smooth animation
- Unified sidebar with single `<aside>` and CSS width transition
- Compact icon-only action buttons on secrets page
- Removed duplicate page titles (shell header as single source)
- Project logo integrated across all touchpoints
- Step Two (macOS/iOS) RTF import format support

**Infrastructure**

- Worker rate-limit migrated from in-memory Map to D1-backed storage
- Backup restore with hash-based deduplication via batchImportSecrets
- DB-saved theme synced to next-themes on settings load

### Changed

- Rewritten backup page for archive-based flow (replaced old blob-based backup)
- Removed worker cron backup, dead code, and stale tests
- Sidebar footer aligned with basalt design pattern
- Login page aligned with basalt badge card design
- ThemeToggle converted to 3-state cycling (system/light/dark)
- Dev port changed from 7021 to 7042, then to 7026

### Fixed

- ALLOWED_EMAILS fail-closed instead of fail-open
- Backup download button wired with blob download handler
- Duplicate detection added to batch import
- OTP parameter validation on createSecret/updateSecret
- Dialog overlay gap fixed by portaling to document.body
- Uint8Array.from() for fflate cross-realm compatibility
- Cast Uint8Array.buffer to ArrayBuffer for Web Crypto API
- Railway container networking (bind to 0.0.0.0)
- Docker build fixes (base image, lockfile, tsconfig context)

### Test Coverage

- **42 test files**, **813 Vitest tests** passing
- Import-parsers coverage boosted to 95%+
- Backy server action tests added

Initial release — complete modernization from Cloudflare Workers template-string app to Next.js 15 full-stack PWA.

### Added

**Phase 1: Project Skeleton**

- Next.js 15 + React 19 + TypeScript project setup with Bun
- Tailwind CSS 3 + shadcn/ui design system with HSL tokens
- ESLint 9 flat config + Husky pre-commit hooks
- NextAuth v5 + Google OAuth with `ALLOWED_EMAILS` whitelist
- Middleware-based route protection
- App Router layout with dashboard shell

**Phase 2: Infrastructure Layer**

- Cloudflare D1 HTTP client with Drizzle ORM schema
- `ScopedDB` multi-tenant database abstraction (per-user isolation)
- Structured 5-level logger
- Sliding window + fixed window rate limiting (5 presets)
- i18n system with English and Chinese (Simplified)
- Health check (`/api/health`) and liveness probe (`/api/live`)

**Phase 3: Model Layer (TDD)**

- OTP engine: TOTP/HOTP generation with SHA-1/256/512, Web Crypto API
- Base32 codec with RFC 4648 compliance
- Secret parser: `otpauth://` URI parsing and generation
- 18+ import format parsers (Aegis, andOTP, 2FAS, Bitwarden, Google Authenticator, etc.)
- 17+ export format generators
- AES-GCM 256-bit encryption/decryption
- Backup model with hash-based deduplication

**Phase 4: Worker Backend**

- Cloudflare Worker for edge tasks
- Quick OTP endpoint for fast code generation
- Favicon proxy with waterfall across 4 sources
- Cron-triggered daily backup

**Phase 5: ViewModel + View Layer**

- Server Actions for secrets, backup, settings, dashboard
- ViewModel hooks bridging actions to React components
- Secret list with search, TOTP countdown, copy-to-clipboard
- Secret form dialog (add/edit) with validation
- Import/export dialogs supporting all formats
- Backup management view
- Settings view (theme, language, encryption)
- Developer tools (QR codec, Base32 codec, key generator, time-step visualizer)
- App sidebar with navigation and version badge
- Delete confirmation dialog
- Theme toggle (light/dark/system)

**Phase 6: PWA + Offline**

- Serwist 9 service worker with precache + runtime caching
- PWA manifest with shortcuts, maskable icons, protocol handlers
- IndexedDB offline queue with retry logic
- Background sync with handler registry
- `web+otpauth://` protocol handler registration
- Offline fallback page
- PWA install prompt component

**Phase 7: E2E Tests + Deployment**

- API E2E test infrastructure with MockScopedDB
- 58 API E2E tests (secrets CRUD, backup, settings, dashboard)
- Playwright E2E configuration with auth setup
- 35 Playwright tests (auth flows, secrets, backup, tools, settings)
- Multi-stage Dockerfile for Railway deployment
- Production-ready `.dockerignore`

### Test Coverage

- **41 test files**, **697 Vitest tests** passing
- **35 Playwright E2E tests**
- Coverage target: ≥90% on model and lib layers
