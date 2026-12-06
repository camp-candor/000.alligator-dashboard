# 🎭 GOBLIN DASHBOARD // THE IMPRESARIO'S FLIGHT DECK

> **Cluster 05.delivery • Axis B (Representation / Artifact Hardening)**  
> Web-native supervisory console and directorial flight deck for the autonomous
> digital opera house.

---

## I. OVERVIEW & THE OPERATIC PARADIGM

An animated episodic series is not assembled as software; it is a **Grand Opera
(_Dramma per Musica_) compiled from an immutable Libretto into staged acoustic
and visual reality**[cite: 5, 7].

The **Goblin Dashboard** is **The Royal Box**—the human-in-the-loop directorial
flight deck[cite: 7]. The user standing at the podium acts as **The Impresario
(and Principal Maestro)**, directing dramatic tension, pacing, and staging
through cryptographically signed score intent envelopes (`SET_COMPRESSION`,
`PIN_DYAD`, `OVERRIDE_CLOCK`)[cite: 7].

### Core Invariants & Boundaries

- **$0\text{ MB}$ GPU VRAM Footprint:** The dashboard executes zero video
  compositing and boots zero headless rendering browsers; optical printing is
  compiled downstream via Remotion software rasterization (`--gl=swangle`) on
  local Rig 1 or dedicated foundry instances[cite: 7].
- **"Intents, Never Commands":** The dashboard owns zero legislative authority
  over narrative canon and executes no raw database mutations; it dispatches
  signed intents across the network to upstream simulation reducers[cite: 7].
- **Deep-Frozen Canon Consumption
  ($T_0 = \$0.00$):** Canonical truth (`bible-state.json`) is ingested via deep-frozen proxies; any client-side attempt to mutate lore throws a fatal `TypeError` at stage $T_0$
  before any neural voice or GPU compute is invoked[cite: 7].

---

## II. THE THREE-CHAMBER MONOREPO TOPOLOGY

This repository is organized as a private npm monorepo
(`workspaces: ["packages/*", "apps/*"]`):

```text
.
├── apps/
│   ├── dashboard/       # [THE ROYAL BOX] Impresario Flight Deck (Astro SSR + React SPAs)
│   ├── worker/          # [THE PROMPTER'S BOX] Edge Control Plane (Hono + Durable Objects)
│   └── 995.library/     # [THE HOUSE ORGAN] Terminal Curses Engine (Immutable Upstream Harness)
│
├── packages/
│   └── 100.agent/       # [THE ACOUSTIC DISPATCH] Dynamic Identity & 4-Tier Resolution Cascade
│
└── data/                # [THE HISTORICAL RECORD] Daily directives, build transcripts, & audit ledgers

```

### 1. `apps/dashboard` — The Royal Box & Il Retroscena

The user-facing application built on **Astro SSR** using two distinct
architectural patterns:

- **The Stage Window (_Il Vetro di Scena_):** Interactive directorial suites
  (`/director/*`, `/telemetry/*`, `/review/*`) are full-viewport container pages
  mounting autonomous, repo-siloed React SPAs inside a dedicated
  `<iframe id="flight-deck">` with complete client-side security sandboxing.
- **Il Retroscena (_The Backstage_):** The engineering maintenance deck
  (`/backstage/*`) is cleanly embedded **natively inside Astro SSR**, providing
  zero-client-JS HTML scaffolding, direct sub-5ms Cloudflare D1 queries, and
  physical access to Git lockfiles without leaking infrastructure secrets.

### 2. `apps/worker` — The Prompter’s Box (_La Buca del Suggeritore_)

The Cloudflare Worker edge control plane and stateful actor kernel
(`AgentSessionDO` / `ShotCoordinatorDO`):

- **Single-Threaded Baton Mutex:** Serializes conflicting directorial cues in
  memory to prevent race conditions or split-brain state.

- **Intermission Hibernation ($0.00 Idle Cost):** Leverages the WebSocket
  Hibernation API to evict V8 memory during dramatic pauses while sustaining
  client connections at Anycast edge nodes.

- **Monotonic Epoch Fencing:** Stamps incrementing lease counters ($N \to N+1$)
  in transactional NVMe storage (`ctx.storage`), rejecting stale client writes
  with `HTTP 409 Conflict`.

- **Prompt Book Memory (Reconnection Replay):** Pushes uncommitted slider deltas
  upon browser reconnection without querying upstream cold databases.

### 3. `apps/995.library` — The House Organ Console

The Blessed Curses terminal management interface and reactive state engine.

> ⚠️ **HARNESS IMMUTABILITY BOUNDARY:** `apps/995.library/995.library/**` is
> **STRICTLY IMMUTABLE**.
>
> The sole permitted modification file in this workspace is
> `apps/995.library/run.ts`. All boundary checks are enforced in CI via
> `npm run check:boundary`.

### 4. `packages/100.agent` — The Acoustic Cascade

Provides the 4-tier endpoint resolution cascade (`agentBaseUrl` →
`packageBaseUrl` → `WORKER_URL` → loopback) and dynamic repository identity
extraction (`getRepoIdentity`) from root `package.json`.

---

## III. DUAL-HALL DEPLOYMENT MODES

The dashboard toggles seamlessly between dual runtime topologies:

| Capability            | The Chamber Salon (`TARGET: [LOCAL]`)               | The Grand Opera House (`TARGET: [LIVE]`) |
| --------------------- | --------------------------------------------------- | ---------------------------------------- |
| **Directorial Shell** | Astro SSR via Node.js (`http://localhost:4321`)     | Cloudflare Pages (`@astrojs/cloudflare`) |
| **Control Plane**     | Local Wrangler dev server (`http://127.0.0.1:8787`) | Live Cloudflare Edge (`*.workers.dev`)   |

| | **The Pit Maestro** | Rig 1 Local Host (`produceEpisode.ts`) | Rig 1 Local
Host via Staging Pull | | **Scenic Foundry** | Rig 2 ComfyUI
(`http://127.0.0.1:8188`) | Ephemeral Cloud GPU Burst (RunPod / Modal) | |
**Vocal Soloists** | Local Python microservice on port 8000

| Local Python microservice on port 8000

| | **Marginal Cloud Fee** | **$0.00 (Zero Cloud Incurred)** | Billable Edge
Compute & GPU Seconds |

---

## IV. GETTING STARTED

### Prerequisites

- **Node.js:** `>= 20.0.0`

- **npm:** `>= 10.0.0`
- **System Binaries:** `git`, `ffmpeg`, and `ffprobe` accessible on `PATH`

### 1. Installation

Clone the repository and install dependencies at the monorepo root:

```bash
git clone [https://github.com/camp-candor/goblin-dashboard.git](https://github.com/camp-candor/goblin-dashboard.git)
cd goblin-dashboard
npm ci

```

### 2. Verification Gauntlet

Ensure all project references compile cleanly and boundary fences are
unbreached:

```bash
# Verify TypeScript across project references
npm run check:types

# Execute monorepo test battery (worker -> agent -> library)
npm test

# Assert the immutable runner harness boundary (must return 0 breaches)
npm run check:boundary

```

### 3. Launching the Repertoire Cockpits

```bash
# Launch the Impresario's Flight Deck (Astro SSR on port 4321)
npm run dashboard:dev

# Launch the Prompter's Box (Cloudflare Worker on port 8787)
npm run worker:dev

# Launch the House Organ (Blessed Curses Terminal UI)
npm run tui

```

---

## V. IL RETROSCENA // THE OPERATIC FLEET

The **Backstage** deck (`/backstage`) monitors and governs the nine sovereign
repositories that compose the studio fleet:

1. **`000.goblin-lore` (`001.lore`):** _Il Libretto Sacro_ — The immutable
   narrative canon, characters, and 3-pass compiler.

2. **`worker-sower-engine`:** _Il Motore Drammatico_ — The narrative simulation
   core, 2d6 duels, and Paranoia Clocks.

3. **`worker-sower-conductor`:** _Il Maestro al Cembalo_ — The Rig 1 pipeline
   coordinator and 24 fps frame quantizer.

4. **`audio-microservice`:** _Il Coro e I Cantanti_ — Neural TTS voice synthesis
   generating 48 kHz WAV stems on port 8000.

5. **`goblin-assets-visual`:** _La Scenografia e I Costumi_ — LFS-tracked
   character puppets, visemes, and backdrop plates.

6. **`goblin-viewport-template`:** _Il Palcoscenico_ — Remotion video
   compositing press and frame layout generator.

7. **`goblin-episodes`:** _Gli Archivi del Repertorio_ — Sealed, reproducible
   master episodes and provenance manifests.

8. **`000.repo-bot`:** _Il Sipario Tagliafuoco_ — Edge orchestrator, ref
   shields, and 4-stage saga rollback engine.

9. **`apps/995.library`:** _L'Organo Teatrale_ — The Blessed terminal harness
   and reactive RxJS state bus.

---

## VI. SCRIPTS & COMMAND REFERENCE

| Command                   | Target / Purpose                                                                |
| ------------------------- | ------------------------------------------------------------------------------- |
| `npm run dashboard:dev`   | Starts the Astro SSR showrunner cockpit on `http://localhost:4321`.             |
| `npm run dashboard:build` | Compiles the Astro application targeting Cloudflare Pages.                      |
| `npm run worker:dev`      | Boots the Cloudflare Worker control plane locally via Wrangler (port 8787).     |
| `npm run tui`             | Launches the Blessed terminal cockpit interface via `apps/995.library/run.ts`.  |
| `npm run check:types`     | Typechecks all monorepo project references (`tsc -b`).                          |
| `npm run check:boundary`  | Validates that `apps/995.library/995.library/**` has 0 modifications.           |
| `npm run check:all`       | Runs unified validation (`check:types` + Prettier + ESLint).                    |
| `npm run fix`             | Automatically applies Prettier formatting and ESLint fixes across workspaces.   |
| `npm run ship:staging`    | Builds and deploys the Worker to Cloudflare Staging and executes staging tests. |

---

## VII. AGENT LAWS & CONTRIBUTOR PROTOCOLS

Autonomous coding agents (Jules, Antigravity) operating in this workspace must
obey the invariants specified in
[`AGENTS.md`](https://www.google.com/search?q=./AGENTS.md):

- **The S_clean Anchor:** Before modifying files, query `get_commit_sha` on
  `main` to capture the rollback anchor.

- **Ephemeral Branch Isolation:** Direct mutations to `main` are structurally
  prohibited; all changes must be committed to an ephemeral branch matching
  `spec/TASK-XX-<short-sha>`.

- **Pure 7-Bit ASCII Compliance:** Multi-byte unicode emojis that corrupt
  terminal emulators are forbidden; all telemetry must use ASCII tokens (`>>`,
  `[OK]`, `[FAIL]`, `::`)[cite: 4, 8, 19].
- **Secret Hygiene:** All outbound logs and error strings pass through
  `redaction.ts` to scrub credentials (`ghp_*`, `cfut_*`, `Bearer`).

```

```
