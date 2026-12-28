# Gridbolt — Go-To-Market & Launch Playbook

_Authoritative strategy · December 2026 · Creator & Maintainer: [Rudresh Narwal](https://github.com/RudreshNarwal) · License: [Apache-2.0](../LICENSE)_

> **One-line positioning:**
> **Gridbolt** is a fast, Apache-2.0 open-source **Rust + Apache Arrow database workbench** with a built-in **fail-closed AI-agent firewall** — one 26.8 MB DMG app for **PostgreSQL, MySQL, SQLite, DuckDB, SQL Server, MongoDB, Redis, ClickHouse & 35+ more** (replacing 3–4 separate GUIs), with atomic `⌘S` edits and safe MCP access for Claude Code, Cursor, and Codex.

### Multi-Database Thesis (Why We Freeze *New* Drivers, Never Hide Existing Breadth)
- **Freeze building net-new exotic drivers** (Oracle, SAP HANA, DB2, etc.) — engine-count checklists alone don't win HN or Reddit.
- **Showcase all 43 databases & profiles we *already* ship right above the fold** — replacing separate Postgres, SQLite/DuckDB, MongoDB, Redis, and ClickHouse tools with **one fast 26.8 MB Rust workbench** *is* a major everyday conversion hook and must appear visually on every OG card, README banner, and landing-page hero.

---

## 1. Why the Old Plan Stalled (Root-Cause Diagnosis)

The previous `Table-IQ` launch stalled at **1 star, 1 fork, 2 unique repo visitors / 14 days, and 10 DMG downloads** for six structural reasons:

1. **Brand collision & weak URL identity**: `"TableIQ"` collides 100% on Google with `tableiq.io` (an established hospitality/camera-analytics AI SaaS). Hosting on `tableiq.ideolyst.com` and using a hyphenated `Table-IQ/Table-IQ` slug broke search discovery and credibility.
2. **Wrong positioning wedge**: Leading with *"free Rust/Tauri Mac DB client with unlimited tabs"* puts Gridbolt dead last in a crowded fight against Tabularis (~5.8k★), DBDelve (~2.8k★), Tusk, TablePro, WhoDB (~5k★), and DBeaver. Meanwhile, our genuinely elite **adversarial MCP firewall** (`guard.rs`, `mongo_guard.rs`, `redis_guard.rs`, 1,100+ LOC attack suite) was hidden inside a collapsed `<details>` block.
3. **Defensive, apologetic copy**: Saying *"no speed advantage claimed"*, *"unsigned preview"*, and *"check vendor terms"* in the hero and comparison table convinced visitors *not* to try the app.
4. **Install & first-run cliff (~90%+ drop-off)**: Unsigned Apple-silicon-only DMG, no `brew install --cask`, empty cold-start screen, no Playground DB, no TablePlus/DBeaver/Docker connection import.
5. **Repo clutter**: 170 markdown files and ~93 MB of stale sprint screenshots (`docs/finalize/`) + duplicate videos made an otherwise serious 36.5k-LOC Rust / 17k-LOC test codebase look like an uncurated scratchpad.
6. **AGPL + CLA friction**: `AGPL-3.0-only` triggers blanket compliance bans on corporate dev laptops even for desktop use, and CLA walls deter first-time contributors.

**Every one of those six bottlenecks is fixed in this plan.**

---

## 2. GitHub Organization & Personal Fame Strategy

**Decision: Rename the existing `Table-IQ` GitHub org → [`github.com/gridbolt/gridbolt`](https://github.com/gridbolt/gridbolt)** (plus companion repos `gridbolt/mcp-guard-bench` and `gridbolt/homebrew-tap`).

Why an org beats `github.com/RudreshNarwal/gridbolt` (just like **OpenCode**, **Ghostty**, **Tabularis**, **DuckDB**, and **Turso**):
- `github.com/RudreshNarwal` currently hosts **282 mixed public repositories** (clones, coursework, experiments, forks) with 7 followers. Burying a flagship developer tool there dilutes product identity and blocks clean companion repos (`gridbolt/mcp-guard-bench`, `gridbolt/homebrew-tap`, `gridbolt/docs`).
- A dedicated **`gridbolt`** org matches the canonical install command (`brew install --cask gridbolt/tap/gridbolt`), uncontested domain (`gridbolt.dev`), and serious OSS credibility when developers check the repo before granting database access.

### 5-Point Personal Fame Checklist (Ensure **Rudresh Narwal** Owns the Credit)
1. **Apache-2.0 License & Copyright**: `Copyright 2026 Rudresh Narwal` in [NOTICE](../NOTICE) and [LICENSE](../LICENSE).
2. **Visible Author Attribution**: *"Created by [Rudresh Narwal](https://github.com/RudreshNarwal)"* in `README.md` hero/footer, website hero/footer, app About dialog, and `gridbolt` org `.github/profile/README.md`.
3. **Profile Optimization (`github.com/RudreshNarwal`)**: Pin `gridbolt/gridbolt` and `gridbolt/mcp-guard-bench` at the top; update bio to lead with *"Creator of Gridbolt (Apache-2.0 Rust + Arrow DB workbench & AI-agent firewall)"*; link `gridbolt.dev` and X/LinkedIn.
4. **Founder-Led Technical Writing**: Publish Wave 1 (`mcp-guard-bench`), Wave 2 (Arrow IPC 20M-row benchmarks), and Wave 3 (`Show HN`) strictly under Rudresh's personal HN, Reddit, X, LinkedIn, and DEV/Hashnode accounts — first-person engineering voice, zero corporate PR speak.
5. **Dual Social Proof**: Every link shared drives stars to `gridbolt/gridbolt` AND followers/reputation directly to `@RudreshNarwal`.

---

## 3. Distribution, Signing & Cross-Platform Readiness

- **Live `v0.8.19` cross-platform preview builds** (`PR #58` merged, published on [GitHub Releases](https://github.com/gridbolt/gridbolt/releases/latest)):
  - **macOS (Apple Silicon):** `26.8 MB` `.dmg` (unsigned preview today).
  - **Windows (`x64`):** `.exe` (NSIS installer) and `.msi` (managed IT), verified via Docker cross-packaging.
  - **Linux (`x86_64`):** `.deb`, `.rpm`, and `.AppImage`, verified via Docker install tests (`docs/PACKAGING.md`).
- **Signed Universal macOS (`v0.9.0`):** Code-sign and notarize Universal macOS (`arm64` + `x86_64`) using **Access Labs Private Limited**'s Apple Developer ID certificate in `.github/workflows/release.yml` once secrets are configured (`APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`, `APPLE_SIGNING_IDENTITY`, `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID`).
- **Package Managers** (target `v0.9.0`):
  - macOS: `brew install --cask gridbolt/tap/gridbolt`
  - Windows: Winget / direct signed installer
  - Linux: AppImage / `.deb` / `.rpm` / one-line installer
  - Companion repo: `gridbolt/homebrew-tap` auto-updated on every `v*` release tag.

---

## 4. Master 14-Step Fix & Upgrade Table

| Step | Phase | Category | Status | What Was Broken | Concrete Change | Key Files / Surfaces | Why It Drives Stars & Adoption |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **1** | **1A/1B** | Brand, Org & Repo Reset | **DONE** | `TableIQ` collides 100% with `tableiq.io`; pre-launch `Sqlward` collided with `shygoly/sqlward` (which already owned `npm install sqlward` and `claude mcp add sqlward`); hyphenated `Table-IQ/Table-IQ`; bundle ID `ai.rhobots.tableiq`. | Phase 1A/1B built the letterless geometric lock-grid icon, permissive open-source license, docs, site, and Windows/Linux packaging; finalized brand reset to uncontested **`Gridbolt`** (`gridbolt`, `dev.gridbolt.app`, `gridbolt.dev`, `github.com/gridbolt/gridbolt`), MCP key (`gridbolt`), brand SVGs, workflows, zero-data-loss config/4-tier Keychain/theme migrations (`gridbolt` → `sqlward` → `tableiq`), GitHub org/repo rename, org avatar/bio, and `gridbolt/.github` profile README. | `Cargo.toml`, `package.json`, `tauri.conf.json`, `src-tauri/src/`, `src/`, `website/`, GitHub org | Zero Google/npm/MCP collision, engine-agnostic 43-DB clarity, org-level credibility + Rudresh attribution. |
| **2** | **1A** | Logo, Icons & Social OG | **DONE** | Old glowing cyan shield looked like a VPN/antivirus; OG clipped subcopy & had white-sticker glare. | Built **Bolted G** 3-master optical icon (`1024`/`32`/monochrome `16`) + **Arc Cyan** palette, regenerated all Tauri `.icns`/`.ico`/PNGs, pruned duplicate media (~32 MB), and generated non-clipped `og-gridbolt.png` (`1280×640`) + `og.png` (`1200×630`) with 8 labeled dark chips + `+35 more` (`43` exact). | `src-tauri/icons/`, `src/assets/brand/`, `website/public/favicon.svg`, `docs/brand/og-gridbolt.png`, `website/public/img/og.png` | Crisp, trustworthy 3-second systems-tool identity on GitHub, HN, Reddit, and X. |
| **3** | **1A** | License & Legal | **DONE** | `AGPL-3.0-only` + `CLA.md` scares corporate devs and blocks casual PRs; MIT lacks an explicit patent grant. | Moved to **Apache License 2.0** (`Apache-2.0`, `Copyright 2026 Rudresh Narwal`, explicit patent grant + Section 5 inbound = outbound with zero CLA); synced `LICENSE`, `NOTICE`, `LICENSING.md`, `LICENSE-EXCEPTIONS.md`, `bench/mcp-guard-bench/`, manifests, app UI, README, and website `/license`. | `LICENSE`, `NOTICE`, `package.json`, `src-tauri/Cargo.toml`, `CONTRIBUTING.md`, `website/public/licenses/` | Eliminates corporate laptop bans, adds explicit patent protection, and maximizes enterprise trust, stars, forks, and PRs. |
| **4** | **1A** | Repo, Markdown & Media Cleanup | **DONE** | 170 `.md` files + ~50 MB stale sprint screenshots + ~32 MB duplicate videos/posters/OGs. | Deleted `docs/finalize/`, `docs/launch/`, `docs/superpowers/`, `docs/design/`, `website/site-plan/`, `root.md`, `pending.md`, `TODOS.md`, `CLA.md`, and 4 redundant video cuts + duplicate brand copies. Wrote lean `GTM.md`, `ROADMAP.md`, `MCP-FIREWALL.md`, `BENCHMARKS.md`, `brand/README.md`. | `docs/`, root `.md`, `website/public/video/` | Repo immediately looks crafted, lean, and disciplined. |
| **5** | **2A** | First-Run & Onboarding UX | **DONE** | Empty screen (`"No saved connections yet"`) requires manual DB credentials on launch. | Shipped **1-Click Built-in Playground DB** (5-table SQLite storefront with FKs & synthetic PII), **auto-detect local Docker DB containers / TablePlus / DBeaver / `.env` `DATABASE_URL`**, and **1-time local-only post-wow GitHub Star toast** (fires once after 3rd `⌘S` commit or first MCP proposal; zero telemetry). | `playground.rs`, `discover.rs`, `envImport.ts`, `DiscoverModal.tsx`, `StarToast.tsx`, `ConnectionManager.tsx`, `Onboarding.tsx` | Cuts time-to-wow to seconds, turns real wow moments into GitHub stars cleanly, and makes switching effortless. |
| **6** | **2B** | Core UI / UX Declutter | **DONE** | Empty right Inspector wastes 22% width on SQL/ERD/Lobby tabs; cluttered toolbar icons; awkward pill truncation. | Auto-collapses Inspector on non-table tabs (`inspectorLayout.ts`); trims default G4 toolbar to 3 crisp icons + live **MCP Shield status pill** (`mcpShield.ts`, `TitleBar.tsx`); fixes narrow-window pill truncation; unifies AI into global **`⌘I` drawer** with auto-named query tabs (`queryTabTitle.ts`). | `MainShell.tsx`, `TitleBar.tsx`, `QueryView.tsx`, `tabsStore.ts`, `shellKeymap.ts` | Calm, intentional density matching Linear, Zed, and TablePlus. |
| **7** | **2A/2B** | Everyday Dev & Vibe-Coder Delights | **DONE** | Bundled DuckDB/Arrow hidden behind import modal; no persistent SQL sessions; basic cell view. | **2A:** drag-drop / picker / file-association **`.parquet`, `.csv`, `.json`, `.sqlite`, `.duckdb`** inspector (read-only DuckDB views), **Copy as TypeScript interface**, and **1-click "Fix with AI"** on query errors. **2B:** dedicated **persistent per-tab SQL sessions** (Postgres, MySQL, SQLite, DuckDB) with **`IN TRANSACTION`** pill + 1-click **Commit / Rollback / Reset session**, plus **Rich Cell Drawer** (JSON Copy/Collapse, UUIDv7/timestamp hints, safe Markdown Preview/Raw toggle). | `tauri.conf.json`, `playground.rs`, `rowFormat.ts`, `cellFormat.ts`, `Inspector.tsx`, `drivers/`, `QueryView.tsx` | Daily-driver stickiness — devs open Gridbolt even before migrating prod DBs. |
| **8** | **3** | Agent Write Staging *(Killer Feature)* | **DONE** | MCP `run_query` is binary (blocked or executes raw writes directly); blocked writes are dead red errors. | Added **`Staged Approval` mode** per shared SQL connection: `propose_write` and valid `run_query` writes run a non-executing `EXPLAIN` preview and pause inside the **`Agent Proposal` review bar** (`StagedReview`, `⌘S` Approve / Reject) outside query slots, returning the structured verdict to the agent. Added **"Open in SQL Tab"** on proposal cards and Activity rows. | `src-tauri/src/mcp/{proposals,server,mod}.rs`, `mcpProposalsStore.ts`, `TitleBar.tsx`, `McpActivityView.tsx`, `StagedReview.tsx` | Directly solves the #1 complaint on `r/ClaudeCode`, `r/mcp`, and `r/PostgreSQL`. |
| **9** | **3** | PII Masking & 1-Click MCP Setup | **DONE** | Sensitive columns leak raw to cloud LLMs; manual JSON setup for coding agents. | Added **per-connection PII Column/Field Redaction** in Rust (`redact.rs`, iterative glob matcher; defaults: `*password*`, `*secret*`, `*token*`, `*api_key*`, `*ssn*`, `*email*`, `*phone*`, etc. + custom globs, SQL + nested MongoDB) with **`N cols masked`** badges in Activity; **1-click setup for Claude Code, Cursor, Codex, Windsurf, Zed, OpenCode & Claude Desktop** + live **"Test Guard"** self-test button + volatile-function catalog audits. | `src-tauri/src/mcp/{redact,guard,mongo,server}.rs`, `src/lib/mcp.ts`, `McpSettings.tsx`, `src-tauri/tests/guard_live.rs` | Turns security fear into an instant trust win. |
| **10** | **4** | Reproducible Performance Benchmarks | **DONE** | README previously had no native speed/RAM data. | Benchmarked **6 desktop workbenches** (`Gridbolt v0.8.18` `310.9 ms` / `73.4 MB` `arm64` / `248.3 MB` RSS incl. WebKit XPC vs Tabularis, TablePlus [`169.2 MB` RAM], DbGate [`534.8 ms`], Beekeeper, DBeaver [`6,116.4 ms`, 2/5]) + **20M-row Postgres (`big.sql`, 58× keyset)**, 1M SQLite (18.6×), and 1M DuckDB (182.5×) Arrow IPC. Light/dark SVGs in `README.md` and `docs/BENCHMARKS.md`. | `bench/`, `docs/BENCHMARKS.md`, `docs/brand/bench-{clients,performance}.svg`, `README.md` | Verifiable, shareable engineering proof that `r/rust` and HN love upvoting. |
| **11** | **4** | Standalone `mcp-guard-bench` *(Trojan Horse)* | **DONE** | Adversarial attack suite lived only inside `src-tauri/tests/`. | Published standalone public Apache-2.0 repo [`gridbolt/mcp-guard-bench`](https://github.com/gridbolt/mcp-guard-bench) (601 payloads, `1,210/1,210` checks, 0 FN/FP, `1.21 µs` median) **plus live 4-server Docker Postgres 16 benchmark (`v1.1`, `log_statement=all` + `pg_locks`)**: **Gridbolt 43/43 T1 & 11/11 T2 (`0` DB lines, `401` auth, `403` localhost Origin)** vs `postgres-mcp` (`42/43` T1, NUL truncation), `dbhub` (`40/43` T1, 2 locks held), and `server-postgres` (`38/43` T1, 2 locks held). | `bench/mcp-guard-bench/`, `gridbolt/mcp-guard-bench`, `docs/brand/bench-mcp-compare.svg`, `docs/MCP-FIREWALL.md` | Security research spreads far wider than generic product launch posts. |
| **12** | **5** | Signed Cross-Platform `v0.9.0` + Brew | **IN PROGRESS** | Unsigned Apple Silicon DMG only; no Homebrew cask. | Cross-platform `v0.8.19` installers (macOS Apple Silicon `26.8 MB` `.dmg`, Windows x64 `.exe`/`.msi`, Linux x86_64 `.deb`/`.rpm`/`.AppImage`) merged (`PR #58`) and live on GitHub Releases (`PR #69`). Remaining for `v0.9.0`: sign/notarize **Universal macOS** via Access Labs Private Limited Developer ID and publish `gridbolt/homebrew-tap` + Winget. | `.github/workflows/release.yml`, `docs/PACKAGING.md`, `gridbolt/homebrew-tap` | Removes the Gatekeeper scare dialog and single-OS ceiling. |
| **13** | **1A/5** | Neutral Animated Website, Opt-In Worker & README | **DONE (GH Pages live)** | Ledger Ink blue wash, neon cyan-on-navy, unshipped roadmap shown as live, mac-only hardcoded download, stale `27.4 MB` copy, heavy uncompressed PNGs/WebMs, no zero-cost opt-in backend. | Live at [`https://gridbolt.github.io/gridbolt/`](https://gridbolt.github.io/gridbolt/) (`PR #70–#78`): unified `#0F1115`/`#FFFFFF` + **Arc Cyan** tokens, strict `80px`/`56px` rhythm, interactive SVG schematics, OS-auto-detecting smart downloads across all 6 `v0.8.19` installers, zero-cost **Cloudflare Worker + D1** un-gated `#updates` backend (`infra/optin-worker/`, `gridbolt-optin.ideolyst.com`), WebP `<picture>` + lazy MP4/poster video loading + `content-visibility: auto`, `/privacy`, `/license` (`Apache-2.0`), and `NETWORK.md` audit. Optional `https://gridbolt.dev` flip anytime via `NEXT_PUBLIC_SITE_URL`. | `website/`, `infra/optin-worker/`, `README.md`, `NETWORK.md`, `.github/workflows/deploy-website.yml` | Fast, honest conversion for HN/Reddit/AI-search traffic at zero hosting cost. |
| **14** | **6** | GitHub Hygiene & 3-Wave Launch | **IN PROGRESS** | Discussions disabled, stale verification issues open (#48/#49/#50), missing topics. | Issues `#48`/`#49`/`#50` closed, Discussions enabled, repo description + 14 topics set via `gh`, custom Social Previews (`og-gridbolt.png` & `og-mcp-guard-bench.png`) uploaded, 5 `good first issue` tickets (`#64`–`#68`) opened, and `@RudreshNarwal` profile updated. Remaining: re-sync `gridbolt/mcp-guard-bench` & GitHub bio to `Apache-2.0`, then execute **3 spaced technical waves** + directory PRs (`awesome-mcp-servers`, `awesome-rust`, `awesome-tauri`, Smithery, Glama, AlternativeTo, OpenAlternative). | GitHub org/repo settings, external communities | Compounds organic stars, inbound PRs, AI recommendations, and daily active users. |

---

## 5. 3-Wave Content-Led Launch Playbook

Space each wave **4–5 days apart** so every drop earns its own organic front-page cycle instead of burning all channels in one noisy blast.

### Wave 1 — The Security Research Drop *(Trojan Horse)*
- **Asset**: Open-source **`gridbolt/mcp-guard-bench`** + concise technical post: *"We threw 100+ read-only bypass and OS-escape payloads at popular database MCP servers — here is what leaked, and how we built a fail-closed guard in Rust."*
- **Payloads to highlight (verified in our own test suite)**: `WITH d AS (DELETE ... RETURNING *)`, comment smuggling & zero-width statement splits, full-width Unicode `ｓｐ_configure` on SQL Server, `COPY ... TO PROGRAM`, DuckDB external file reads without `lock_configuration`, DNS rebinding via `Origin` headers.
- **Channels**: Hacker News (regular link post, written personally by Rudresh), `r/PostgreSQL`, `r/ClaudeCode`, `r/mcp`, `r/netsec`, `r/rust`, X/LinkedIn thread with a 15-second terminal/app capture.
- **Rule**: Keep the post 90% reproducible research and 10% *"Gridbolt is the Apache-2.0 Rust workbench powered by this guard."*

### Wave 2 — The Rust + Apache Arrow Engineering Deep-Dive
- **Asset**: **`docs/BENCHMARKS.md`** + reproducible scripts comparing Gridbolt vs DBeaver, TablePlus, Beekeeper Studio, and Tabularis on Cold Start, Idle RAM, 20M-row Postgres open (`docker/postgres/big.sql`), and Scroll FPS.
- **Title angle**: *"Streaming Postgres rows over raw Apache Arrow IPC into a Canvas grid in Tauri: real numbers vs DBeaver, TablePlus, and Beekeeper."*
- **Channels**: `r/rust`, `r/PostgreSQL`, `r/Database`, Lobste.rs, DEV.to / Hashnode, X (short screen recording on frame 1 showing real scrolling, no logo intro).

### Wave 3 — Official `v0.9.0` Cross-Platform Product Launch
- **Asset**: Signed Universal macOS + Windows + Linux `v0.9.0`, `brew install --cask gridbolt/tap/gridbolt`, 1-click Playground DB, TablePlus/DBeaver import, Staged Write Approval, PII Redaction, and a crisp `<15s` demo GIF + 4 short MP4/WebM proof clips.
- **Channels**:
  - **Show HN** (written personally by Rudresh — zero AI-generated text, honest tradeoffs, stay active for 4+ hours replying to every comment).
  - **Targeted subreddits** (tailored copy per rules): `r/macapps`, `r/selfhosted`, `r/opensource`, `r/LocalLLaMA` (highlight Ollama + PII-masked local MCP).
  - **Compounding directories**: `awesome-mcp-servers`, `awesome-rust`, `awesome-tauri`, `awesome-postgres`, Smithery, Glama, AlternativeTo (under TablePlus & DBeaver), OpenAlternative.co.

### 5.1 Micro-Clip Strategy (5–13s Focused Clips — Shipped) & In-App Growth Guardrails

**Where short 5–13s clips live (and where they don't):**
- **`README.md`**: Keeps **1 single `12.9s` hero GIF (`538 KB`, [`brand/gridbolt-demo.gif`](brand/gridbolt-demo.gif))** so git clones and GitHub page loads stay fast (OpenCode's own `README.md` uses zero GIFs and relies on one sharp hero visual). If a second motion clip is ever added under `## AI-Agent Firewall`, use a GitHub user-attachment `.mp4` (0 bytes in git), never 4–5 committed `.gif` files.
- **Website (`website/public/video/clips/`), GitHub Releases & X/Reddit/LinkedIn Waves 1–3**: Ships **4 focused silent, frame-1 MP4 micro-clips** with **WebP posters** and `LazyFilm` intersection loading (`PR #69` & `PR #78`, 55–199 KB each, razor-sharp retina text, zero intro logo):
  1. `01-playground-rich-inspector.mp4` (`199 KB`): Storefront Playground DB + Rich Cell Drawer + persistent `In Tx` tab.
  2. `02-mcp-block-live.mp4` (`55 KB`): Live MCP `WITH DELETE` / `DROP TABLE` block + `2 cols masked` PII redaction in **MCP Activity**.
  3. `03-staged-agent-approval.mp4` (`151 KB`): Agent `UPDATE` lands in the `⌘S` `Agent Proposal` bar with non-executing `EXPLAIN` preview → human approves atomically.
  4. `04-local-parquet-inspector.mp4` (`178 KB`): Instant read-only DuckDB `.parquet` file inspector in the same window.

**In-App Growth Guardrails (Dev-Tool Adaptation of Consumer Onboarding Playbooks):**
- **Adopt**:
  1. **`<15s` frame-1 proof clips** (above) rather than long marketing reels.
  2. **1-time local-only post-wow GitHub Star toast** — triggered once after the user's 3rd `⌘S` commit or first blocked MCP write, zero telemetry, permanent dismiss (`[Star on GitHub]` · `[Dismiss]`).
  3. **Off-app optional attribution only** — `"Where did you hear about Gridbolt? (optional)"` in [`beta-feedback.yml`](../.github/ISSUE_TEMPLATE/beta-feedback.yml), clean `gridbolt.dev` UTMs, and a pinned GitHub Discussion thread.
- **Explicitly Reject**: Duolingo-style chat mascots, mandatory in-app launch surveys, hard desktop paywalls, exit-intent discount popups, and weekly subscription decoy plans.

---

## 6. Success Metrics & Stop/Pivot Rules (No Vanity Theatre)

Track real signals weekly in a private sheet (zero app telemetry required):
- **Distribution**: GitHub unique visitors, stars, clones, Homebrew installs, release asset downloads by OS.
- **Activation & Retention**: Issues/Discussions opened with real workflows, PRs from external contributors, recurring power users across macOS/Windows/Linux.
- **Security Credibility**: External citations/issues on `gridbolt/mcp-guard-bench`, PRs adding new adversarial attack payloads.
- **Commercial Signal (Month 2+)**: Once Gridbolt crosses **1,500+ stars** (or **20+ qualified work-email waitlist leads** and **3–5 paid pilots**), validate **Team Agent Governance** (central encrypted connection vaults, shared PII redaction policies, immutable SOC2 audit exports, SSO/RBAC) via real buyer conversations — while keeping the entire Apache-2.0 desktop workbench free forever.

### Account & Console Boundary (Unanimous Council Decision — Stage 0–3 OpenCode Playbook)
- **Desktop binary (forever):** Keep `src/` and `src-tauri/` **100% account-free** with zero `@supabase/supabase-js`, zero login/magic-link screens, and `"connect-src": "ipc: http://ipc.localhost"` intact ([NETWORK.md](../NETWORK.md)). OpenCode grew *because* its MIT core needed zero signup; accounts arrived only to unlock hosted billing/team features.
- **Website (`#updates`, Stage 0–1 — Live):** Off-app, **un-gated** opt-in band for release/security digests and Team MCP Governance early access, powered by the zero-cost **Cloudflare Worker + D1** backend (`infra/optin-worker/`, live at `https://gridbolt-optin.ideolyst.com/subscribe`, `PR #77`; env-wired via `NEXT_PUBLIC_OPTIN_PROVIDER=cloudflare` / `NEXT_PUBLIC_OPTIN_ENDPOINT`, with Buttondown/Formspree/Supabase compatibility and GitHub Watch/RSS/Discussions fallback when unset). Never gate downloads.
- **Gridbolt Console / Teams (Stage 2–3, gated on traction above):** Only when a genuinely server-side team feature ships, isolate it under *Settings → Team Console*, authenticate via **GitHub OAuth / OIDC + RFC 8628 Device Flow** in the system browser (never desktop email magic links), and keep DB secrets client-side encrypted (E2EE) so raw credentials never touch our servers.

---

## 7. Live `README.md` Structure & `v0.9.0` Flip Checklist

The conversion-focused `README.md` is live (`PR #71`, synced to `Apache-2.0`):

1. **Hero header**: Centered `Gridbolt` icon + [`brand/og-gridbolt.png`](brand/og-gridbolt.png) (`1280×640`) + plain-English one-liner + Apache-2.0 positioning.
2. **Badges**: Apache-2.0 License, macOS Apple Silicon (`26.8 MB` DMG), Platforms (macOS · Windows · Linux), MCP Guard (`17 of 43 engines`).
3. **One crisp `12.9s` hero GIF ([`brand/gridbolt-demo.gif`](brand/gridbolt-demo.gif), `538 KB`)** + dark-mode staged transaction screenshot, keeping the 4 silent MP4 micro-clips on `website/` and Releases.
4. **Database Support (43 total)** summary table → links to `docs/ENGINES.md`.
5. **AI-Agent Firewall** + 1-command Quick Connect snippets for Claude Code & OpenCode → links to `docs/MCP-FIREWALL.md`.
6. **Benchmarks & Security Proof**: light/dark SVG charts (`bench-mcp-compare` + `bench-clients`) → links to `docs/BENCHMARKS.md` and `gridbolt/mcp-guard-bench`.
7. **Install**: live `v0.8.19` macOS / Windows / Linux installers *(flip to `brew install --cask gridbolt/tap/gridbolt` + signed Universal macOS on `v0.9.0`)*.
8. **Development, Documentation index & License (`Apache-2.0`, Rudresh Narwal)**.
