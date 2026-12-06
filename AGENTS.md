# AGENTS.md -- Execution Contract & Architectural Invariants

> Authoritative operational specification for autonomous coding and verification
> agents operating in `000.cauldron-dashboard`. Current source code and this
> contract supersede all historical records in `data/`.

---

## 1. Core Invariants & Non-Negotiable Laws

1. **Package Manager & Workspace Topology:**
   - Standard NPM Monorepo (`workspaces: ["apps/*", "packages/*"]`, Node
     `>=20.0.0`, NPM `>=10.0.0`).
   - Do NOT introduce Yarn, PNPM, Bun, Nx, Lerna, or Turborepo.
   - `"private": true` is mandatory. Never publish packages to external
     registries.
2. **Immutable Blessed Terminal Harness (`check:boundary`):**
   - `apps/995.library/995.library/**` is **STRICTLY IMMUTABLE**. Never create,
     modify, stage, or delete any file inside `apps/995.library/995.library/`.
   - [`apps/995.library/run.ts`](file:///d:/trellis/000.cauldron-dashboard/apps/995.library/run.ts)
     is the **sole permitted modification path** under `apps/995.library/`.
3. **Byte-Level 7-Bit Pure ASCII Compliance (`check:ascii`):**
   - [`scripts/check-ascii.cjs`](file:///d:/trellis/000.cauldron-dashboard/scripts/check-ascii.cjs)
     scans all files (`.ts`, `.tsx`, `.js`, `.jsx`, `.cjs`, `.mjs`, `.json`,
     `.md`, `.txt`, `.yml`, `.yaml`) across `packages/`, `apps/`, `scripts/`,
     and root manifests (`package.json`, `tsconfig.json`, `tsconfig.base.json`,
     `.gitignore`) byte-by-byte
     (` exclusions: node_modules, dist, .git, .wrangler, .mf, 995.library, test`).
   - Every byte MUST be `<= 0x7F`. Multi-byte UTF-8 emojis, box-drawing
     characters, curly quotes, and em-dashes are strictly forbidden. Use pure
     ASCII tokens (`>>`, `::`, `---`, `[OK]`, `[PASS]`, `[FAIL]`,
     `[BOUNDARY_BREACH]`).
4. **TypeScript & Source Tree Inode Hygiene (`check:types`,
   `check:artifacts`):**
   - Strict ESM (`"type": "module"`, `"strict": true`). Local relative imports
     in `.ts` files must use `.js` extensions.
   - Never emit compiled `.js`, `.d.ts`, or `.map` artifacts into
     `packages/100.agent` or `apps/worker/src`. If leaked, run
     `npm run clean:js` immediately.
5. **Dynamic Repository Identity Law:**
   - Never hardcode legacy boilerplate names (`"npm-agent-01"`, `"REPO-BOT"`, or
     sibling repo names such as `"000-artists-dashboard"`) in source, manifests,
     or TUI banners.
   - Resolve identity dynamically from root `package.json` via
     [`packages/100.agent/src/identity.ts`](file:///d:/trellis/000.cauldron-dashboard/packages/100.agent/src/identity.ts)
     (`getRepoIdentity`, `resolveRootPackageJson`).
6. **Astro Dashboard V8 Isolate & Security Boundary (`apps/dashboard`):**
   - `apps/dashboard` targets **Cloudflare Workers (with Static Assets)** via
     `@astrojs/cloudflare` v13+ + React 19 + Clerk (`@clerk/astro`) + Tailwind
     v4. It is **NOT** a Cloudflare Pages project.
   - **Workers-Only Deployment Law (`deploy-cf.yml`, `wrangler.jsonc`):** The CI
     pipeline
     ([`.github/workflows/deploy-cf.yml`](file:///d:/trellis/000.cauldron-dashboard/.github/workflows/deploy-cf.yml))
     deploys with Workers-only commands (`npx wrangler secret put`,
     `npx wrangler deploy`). Any Pages marker in
     [`apps/dashboard/wrangler.jsonc`](file:///d:/trellis/000.cauldron-dashboard/apps/dashboard/wrangler.jsonc)
     flips Wrangler into Pages mode and breaks production deploys with
     `It looks like you've run a Workers-specific command in a Pages project.`
     Therefore:
     1. `wrangler.jsonc` MUST declare `"name": "000-cauldron-dashboard"` (the
        production Worker bound to `https://cauldron.it.com/`) and MUST NOT be
        renamed (e.g., to `"cauldron-dashboard"`), which deploys an orphaned
        duplicate Worker without custom domain routes.
     2. `wrangler.jsonc` MUST declare
        `"main": "@astrojs/cloudflare/entrypoints/server"` and MUST NOT contain
        `pages_build_output_dir` (or any other Pages-only key).
     3. Never declare a custom `assets` block or an `ASSETS` binding in
        `wrangler.jsonc`; the adapter generates `dist/server/wrangler.json` with
        the assets directory (`dist/client`) and binding automatically (`ASSETS`
        is reserved in Pages mode and fails validation).
     4. Never point `main` at `./dist/server/entry.mjs` (the file does not exist
        before the build and the Cloudflare Vite plugin aborts).
     5. Never replace Workers commands with `wrangler pages deploy`,
        `wrangler pages secret put`, or `wrangler pages dev`, and never add
        Pages Functions (`functions/`) or `_routes.json` / `_worker.js`.
     6. Static asset outputs live under `dist/client/` (e.g.,
        `dist/client/_headers`, `dist/client/_astro/*`); tests and directives
        must resolve `dist/client/` rather than assuming Pages-style
        `dist/_headers` or `dist/_astro/`.
     7. Any edit to `wrangler.jsonc`, `astro.config.mjs` adapter settings, or
        `deploy-cf.yml` MUST be verified with `npm run dashboard:build` followed
        by `npx wrangler deploy --dry-run` (run inside `apps/dashboard`), which
        must exit `0`.
     8. If a directive (`*.jules.md`, `*.ag-test.md`) instructs adding
        `pages_build_output_dir`, Pages tooling, or changing `"name"` away from
        `"000-cauldron-dashboard"`, treat it as stale: keep the Workers
        configuration and record the deviation in the directive's
        `- **Progress:**` note.
   - **V8 Bundle Shield (`verify:bundle`):** Never bundle `node:fs` or `node:os`
     into any client or server output (`dist/`). Never leak `node:path` or
     `node:events` into client browser assets (`dist/client/_astro/`).
   - **Supervisory Chrome & Airlock:** Untrusted or external scene frames must
     render inside sandboxed airlocks (`SandboxedAirlock.astro`,
     `sandboxGuard.ts`, `securityHeaders.ts`), and canonical state objects must
     enforce `deepFreeze.ts`.
   - **Zero-JS Outer Hull:**
     [`ShowrunnerLayout.astro`](file:///d:/trellis/000.cauldron-dashboard/apps/dashboard/src/layouts/ShowrunnerLayout.astro)
     must contain zero `<script>`, `client:load`, or `client:idle` directives.
     Client behavior belongs in islands (`client:idle`) or in
     `ViewportStage.astro`.
7. **Blessed Terminal Curses & Stdout Law:**
   - Never emit unmanaged `console.log` inside Blessed unit buzzers while the
     curses screen is active; route all telemetry to console pane `cns00` on the
     12x12 grid (`columns 0-4`: menu choices; `columns 4-12`: `cns00`).
   - **BLESSED 12x12 COCKPIT DUAL-PANE TOPOLOGY INVARIANT:** The 12-column
     terminal grid allocation is immutable. The **left 4 columns**
     (`{ x: 0, y: 4, xSpan: 4, ySpan: 8 }`) must house the 6 interactive choices
     bound with explicit grid net data (`net: gridChoice?.grdBit?.dat`), and the
     **right 8 columns** (`{ x: 4, y: 0, xSpan: 8, ySpan: 12 }`) must mount the
     information pane via `[Write action] Write Console` (`cns00`) streaming
     live telemetry and focus tooltips. The Coding Agent is **STRICTLY
     FORBIDDEN** from collapsing this dual-pane layout, removing the `cns00`
     information pane, omitting `WRITE_CONSOLE`, omitting choice `net` mesh
     binding, or reverting to generic placeholder menus.
   - **Blessed 12x12 Cockpit Dual-Pane Layout Standard:** Every package flight
     deck mounted into the Blessed alternate screen buffer (`apps/995.library`)
     must maintain the dual-pane topology:
     1. **Left Control Pane (Columns 0-4 / 33% width, Rows 4-12):** Houses
        exactly the 6 interactive domain choices, rendered via
        `[Open action] Open Choice` with mandatory
        `net: gridChoice?.grdBit?.dat` binding. Never omit `net` mesh anchoring
        (doing so causes choice rendering to blow out to 100% full-screen width,
        obliterating the layout).
     2. **Right Information & Telemetry Pane (Columns 4-12 / 67% width, Rows
        0-12):** Must mount `cns00` via `[Grid action] Update Grid`
        `{ x: 4, y: 0, xSpan: 8, ySpan: 12 }` AND `[Write action] Write Console`
        `{ idx: 'cns00', dat: { net: gridConsole?.grdBit?.dat, src: 'alligator0' } }`.
        All telemetry, boot banners, and live item-focus descriptions stream
        exclusively into `cns00`.
     3. **Coding Agent Prohibition:** The Coding Agent is **NEVER** to alter,
        collapse, or remove this dual-pane layout, omit `WRITE_CONSOLE`, or
        strip the information panel from the TUI.
8. **Cross-Platform Script Portability:**
   - All `package.json` scripts must run identically on Windows (PowerShell/cmd)
     and POSIX using Node `fs`/`path`/`child_process` APIs rather than raw shell
     built-ins.

---

## 2. File & State Mutation Boundaries

| Path / Scope                                             | Access Level           | Enforcement Gate            | Operational Rule                                                                                                                                                                                                   |
| :------------------------------------------------------- | :--------------------- | :-------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/995.library/995.library/**`                        | **IMMUTABLE**          | `npm run check:boundary`    | Zero dirty or untracked bytes allowed. Restore immediately via `git restore apps/995.library/995.library/`.                                                                                                        |
| `apps/995.library/run.ts`                                | **MUTABLE (Scoped)**   | `check:preflight` / Audit   | Only file in `apps/995.library/` permitted for dynamic route & telemetry wiring.                                                                                                                                   |
| `.env` & `apps/worker/.dev.vars`                         | **LOCAL-ONLY SECRETS** | `npm run check:env`         | Must exist locally with required keys; MUST be gitignored and never staged (`git ls-files` must return 0 lines).                                                                                                   |
| `packages/100.agent/**`, `apps/worker/src/**`            | **SOURCE-ONLY (.ts)**  | `npm run check:artifacts`   | No emitted `.js` or `.d.ts` files allowed alongside `.ts` sources.                                                                                                                                                 |
| `data/overview/**`, `data/build/**`, `data/directive/**` | **APPEND-ONLY**        | Audit Review                | Historical ledger. Never delete or rewrite prior specs; only update designated `- **Progress:**` / `- **Status:**` headers or add new numbered files.                                                              |
| `data/flat/**`, `data/unit/**`                           | **EPHEMERAL**          | `.gitignore`                | Generated buzzer outputs; gitignored and never committed.                                                                                                                                                          |
| `apps/dashboard/wrangler.jsonc`                          | **WORKERS-ONLY**       | `wrangler deploy --dry-run` | Must keep `"name": "000-cauldron-dashboard"` and `"main": "@astrojs/cloudflare/entrypoints/server"`; never rename the Worker or add `pages_build_output_dir`, custom `assets`/`ASSETS` bindings, or Pages tooling. |

---

## 3. Monorepo Topology & Workspace Roles

```text
.
|-- apps/
|   |-- dashboard/                  # Astro + React 19 + Clerk Edge Dashboard (@camp_candor/dashboard) -> cauldron.it.com
|   |   |-- wrangler.jsonc          # Workers-only config (name: 000-cauldron-dashboard)
|   |   |-- src/middleware.ts       # Clerk edge auth, series_slug route guard (307 -> /series/new), perimeter headers
|   |   |-- src/components/         # chrome/, genesis/, islands/, security/, telemetry/, viewport/
|   |   |-- src/layouts/            # Layout.astro (public pages), ShowrunnerLayout.astro (zero-JS proscenium hull)
|   |   |-- src/lib/                # clerkEdge.ts, securityHeaders.ts, canon/, routing/, security/, validation/
|   |   |-- src/pages/              # Astro routes (index, login, signup, series/new, scenes/[id], telemetry/*, api/*)
|   |   |-- src/test/               # Protocol tests & V8 bundle shield scanner (verify-bundle.mjs)
|   |   `-- test/unit/              # Vitest unit batteries (genesis, canon, epistemic, fleet, route guard, viewport)
|   |-- worker/                     # Cloudflare Worker Edge Control Plane (@camp_candor/agent)
|   |   |-- src/                    # index.ts (Hono + AgentSessionDO), tools.core.ts, tools.custom.ts, redaction.ts, rollbackEngine.ts
|   |   `-- test/                   # Worker unit, live HTTP audit, and infrastructure suites
|   `-- 995.library/                # Blessed Terminal UI Harness (@camp_candor/995.library)
|       |-- run.ts                  # Dynamic package loader & CLI entrypoint (ONLY mutable file)
|       `-- 995.library/            # [IMMUTABLE] Core Blessed Curses engine
|-- packages/
|   |-- 000.pivot/                  # Pivot orchestration BEE units (@camp_candor/000.pivot)
|   |-- 100.agent/                  # Agent Domain & Terminal Cockpit (@camp_candor/100.agent)
|   |   |-- BEE.ts & src/           # Unit state manifest, 4-tier endpoint cascade (cascade.ts), identity.ts
|   |   `-- 00.agent.unit/ .. 99.core/ # Agent units, reducers, and Blessed menu switchboard
|   |-- 133.cloudflare/             # Cloudflare management BEE units (@camp_candor/133.cloudflare)
|   `-- 707.cauldron/               # Cauldron domain BEE units & flight deck (@camp_candor/707.cauldron)
|       |-- BEE.ts & hunt.ts        # Unit state manifest & action entrypoint
|       `-- 00.cauldron.unit/ .. 99.core/ # Cauldron units (act/, val/, 98.menu.unit/, 99.bus.unit/)
|-- scripts/                        # Deterministic verification & audit gates
|   |-- check-boundary.cjs          # Asserts apps/995.library/995.library/ has 0 dirty bytes
|   |-- check-ascii.cjs             # Enforces byte <= 0x7F across packages/, apps/, scripts/, and manifests
|   |-- audit-environment.mjs       # Validates .env and .dev.vars keys and gitignore exclusion
|   |-- audit-hydration.mjs         # Validates Node/npm engines, zero lockfile drift, and workspace symlinks
|   |-- audit-ingress.mjs           # Validates repo root, git remotes, and working tree cleanliness
|   `-- setup-merge-shield.mjs      # Configures merge protection rules
|-- .github/workflows/              # deploy-cf.yml (Workers deploy), pr-checks.yml, push-main.yml, release.yml, ...
|-- bin/git-hooks/functions.sh      # Git hook functions (branch check, filename whitelist incl. [ ], lockfile sync, lint-staged)
`-- data/                           # Institutional memory (overview/, build/, directive/day-XXX/)
```

---

## 4. Agent Roles & Directive Execution Protocol

Directives in `data/directive/day-XXX/NNN.<topic>.<role>.md` enforce strict
separation of duties:

| Role Suffix                      | Persona                                | Operational Mandate & Restrictions                                                                                                                                                                                                                                                                                                                                                                             |
| :------------------------------- | :------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `*.jules.md`                     | **Jules** (Implementer)                | Run the `PRE-EXECUTION COMPLETION CHECKLIST` first. If `>= 67%` of checklist items are already satisfied on disk, update `- **Progress:**` with the current ISO timestamp and halt rationale, save the file, and **STOP IMMEDIATELY** without mutating any other file. **NEVER execute, read, or mutate partner `*.ag-test.md` files.**                                                                        |
| `*.ag-test.md`                   | **Antigravity** (Adversarial Verifier) | Execute all verification levels (`Level 0` through `Level 4`), including negative-control tripwire injections (always cleaning up `.tmp` probes in `finally` blocks). Follow the **In-Scope Remediation Mandate (Zero-Handoff Policy)**: proactively fix missing `run.ts` wiring, menu hooks, or `package.json` script bindings, but NEVER weaken `check-ascii.cjs`, `check-boundary.cjs`, or test assertions. |
| `*.gravity.md` / `*.ag-check.md` | **Antigravity** (Architect)            | Perform architectural audits, baseline sealing, and cross-workspace alignment.                                                                                                                                                                                                                                                                                                                                 |

**Directive Port & Runner Remapping:** Legacy directives reference the Astro dev
server on `localhost:4321` and the Blessed cockpit via `npm run dev`. In this
repo the dashboard dev server binds port `3000` (`npm run dev` /
`npm run dashboard:dev`), and the Blessed cockpit launches via `npm run lib` (or
`npm run tui` for the `pivot` route). Substitute these when executing directive
probes and record the substitution in the `- **Progress:**` note.

---

## 5. Environment & Deterministic DevOps Contracts

### 5.1 Environment & Secret Hygiene (`npm run check:env`)

- Root `.env` (cloned from `.env.example`) must declare: `GITHUB_TOKEN`,
  `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_AI_GATEWAY`,
  `LIVE_WORKER_URL`.
- Worker `apps/worker/.dev.vars` (cloned from `.dev.vars.example`) must declare:
  `GITHUB_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`.
- Dashboard CI secrets (`CLERK_SECRET_KEY`, `PUBLIC_CLERK_PUBLISHABLE_KEY`) are
  injected via `npx wrangler secret put` in `deploy-cf.yml`; never commit them.
- Never log raw credentials; all Worker outbound text must pass through
  [`apps/worker/src/redaction.ts`](file:///d:/trellis/000.cauldron-dashboard/apps/worker/src/redaction.ts).

### 5.2 S_clean Firewall & Edge DevOps State Machine (`apps/worker`)

1. **Rollback Anchor (`S_clean`):** Query `get_commit_sha` on `main` before
   provisioning changes.
2. **Ephemeral Branch Isolation:** Never mutate `main` directly via Worker
   tools; create `spec/TASK-XX-<short-sha>` via `create_ephemeral_branch`.
3. **Bounded Commits & PR Promotion:** Commit via `write_repo_file` (UTF-8 safe
   Base64) and promote exclusively via `create_pull_request`.
4. **Saga Rollback:** On CI or check divergence, `executeSagaRollback` closes
   open PRs with tombstones and deletes the ephemeral branch.
5. **Tool Schema Contract:** Declare all Worker tool schemas in
   `@sinclair/typebox` with `{ additionalProperties: false }`. Register core
   tools in `tools.core.ts` and domain tools in `tools.custom.ts`.

---

## 6. Toolchain, Pre-Flight & Verification Gauntlet

### 6.1 Pre-Flight Self-Healing Sequence (Run Before Any Code Change)

```bash
# 1. Assert and self-heal immutable harness boundary if dirty
git status -s apps/995.library/995.library/
# If non-empty: git restore apps/995.library/995.library/

# 2. Run fast pre-flight gate (boundary + 7-bit ASCII + leaked artifacts)
npm run check:preflight
```

### 6.2 Post-Mutation Verification Gauntlet (Mandatory Before Commit/Completion)

Execute in exact sequence from the monorepo root; every command must exit `0`:

```bash
# 1. Unified Quality & Pre-Flight Gate (check:boundary + check:ascii + check:artifacts + tsc -b + prettier + eslint)
npm run check:all

# 2. Full Monorepo Test Battery (worker -> 100.agent -> 995.library -> dashboard)
npm test

# 3. Dashboard Production Build & V8 Bundle Isolation Shield (when touching apps/dashboard)
npm run dashboard:build
npm --workspace=@camp_candor/dashboard run verify:bundle

# 4. Workers Deploy Dry-Run (when touching wrangler.jsonc, astro.config.mjs adapter, or deploy-cf.yml)
cd apps/dashboard && npx wrangler deploy --dry-run
```

> PowerShell 5.x does not support `&&`; chain with `;` and
> `if ($LASTEXITCODE -eq 0) { ... }` when running these on Windows.

### 6.3 Authoritative Command Reference

| Command                   | Purpose                                                                                                              |
| :------------------------ | :------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`             | Start Astro dashboard dev server (`@camp_candor/dashboard`, port 3000).                                              |
| `npm run dashboard:dev`   | Alias of `npm run dev` (`@camp_candor/dashboard`, port 3000).                                                        |
| `npm run lib`             | Launch Blessed terminal cockpit (`npx tsx apps/995.library/run.ts`). Use without extra flags for Level 4 TUI audits. |
| `npm run tui`             | Launch Blessed terminal directly into the `pivot` route (`npx tsx apps/995.library/run.ts -t pivot`).                |
| `npm run dashboard:build` | Build Astro production bundle (`apps/dashboard/dist/client` + `apps/dashboard/dist/server`).                         |
| `npm run worker:dev`      | Start Cloudflare Worker locally via Wrangler (`@camp_candor/agent`, port 8787).                                      |
| `npm run check:preflight` | Run `check:boundary && check:ascii && check:artifacts`.                                                              |
| `npm run check:all`       | Run `check:preflight && check:types && prettier:check && lint:check`.                                                |
| `npm test`                | Run sequential test suite (`test:worker && test:agent && test:library && test:dashboard`).                           |
| `npm run check:env`       | Audit `.env` and `apps/worker/.dev.vars` keys and gitignore protection.                                              |
| `npm run check:hydration` | Audit Node/npm versions, zero `package-lock.json` diff, and workspace symlinks.                                      |
| `npm run check:ingress`   | Audit repository root, git remotes, harness boundary, and working tree cleanliness.                                  |
| `npm run verify:local`    | Boot local Worker on `:8787` and run live HTTP audit (`audit:local`).                                                |
| `npm run fix`             | Auto-fix formatting and lint issues (`prettier:fix && lint:fix`).                                                    |
| `npm run clean`           | Remove `dist/`, `.tsbuildinfo`, and any leaked `.js`/`.d.ts` artifacts (`clean:dist && clean:ts && clean:js`).       |

---

## 7. Git Hook Enforcement & Commit Protocol

Commits and pushes are gated by `.husky/pre-commit`, `.husky/pre-push`, and
[`bin/git-hooks/functions.sh`](file:///d:/trellis/000.cauldron-dashboard/bin/git-hooks/functions.sh):

1. **Protected Branch Guard:** Direct commits or pushes to `master` are blocked.
2. **Branch Naming Regex:** Active branch name must match
   `^[a-zA-Z0-9]+([/-][a-zA-Z0-9]+)*$`.
3. **Staged Filename Whitelist:** Staged file paths must contain only
   `A-Z a-z 0-9 space . _ - + @ / [ ]` (square brackets are permitted for Astro
   dynamic routes such as `[id].astro`).
4. **Automatic Lockfile Sync:** Staging changes in `package.json`,
   `packages/**`, or `apps/**` automatically runs
   `npm install --package-lock-only --no-audit --ignore-scripts` and stages
   `package-lock.json`. Never bypass hooks with `--no-verify`.
5. **Commit Format:** Conventional commits (`feat:`, `fix:`, `chore:`,
   `refactor:`, `test:`, `docs:`, `ci:`).

---

## 8. Error Budgets, Backtracking & Halt Conditions

1. **3-Strike Remediation Cap:** If a typecheck, ASCII scan, bundle
   verification, or unit test fails after **3 consecutive fix attempts**, STOP
   mutating files. Restore broken files to the last green state and report the
   exact diagnostic output.
2. **Negative-Control Probe Cleanup:** When running negative-control tripwire
   tests (e.g., injecting temporary files into `apps/995.library/995.library/`
   or non-ASCII bytes into `scripts/`), always wrap probes in `try / finally`
   blocks so `.tmp` files are deleted even on assertion failure.
3. **Artifact Leak Recovery:** If `check:artifacts` fails due to side-by-side
   `.js` or `.d.ts` files in `packages/100.agent` or `apps/worker/src`, execute
   `npm run clean:js` immediately and re-verify.
4. **Hard Halt (`CONFLICT_BLOCKED`):** Emit `CONFLICT_BLOCKED` and halt
   immediately if a task requires:
   - Modifying `apps/995.library/995.library/**`.
   - Introducing non-ASCII characters (`> 0x7F`) into scanned directories.
   - Bundling `node:fs` or `node:os` into `apps/dashboard` outputs or staging
     `.env` / `.dev.vars` files.
   - Converting `apps/dashboard` into a Cloudflare Pages project (adding
     `pages_build_output_dir`, `wrangler pages *` commands, or Pages Functions)
     or renaming the Worker from `"000-cauldron-dashboard"` instead of keeping
     the Workers + Static Assets deployment.
