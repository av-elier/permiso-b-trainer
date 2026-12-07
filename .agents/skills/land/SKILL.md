---
name: land
description: >-
  Standard procedure for verifying, testing, committing to main/master, and releasing
  the DGT Permiso B Gamified application via GitHub Actions CI and GHCR. Use when preparing to land
  changes, finalize a feature, fix bugs, or release a new build to ensure zero regressions,
  normative DGT conformity, data integrity, and successful live deployment.
---

# Land Workflow: Test, Commit to Main, and Deploy

This skill codifies the verified landing process for **DGT Permiso B Gamified** (`permiso-b-trainer`). Follow these steps sequentially whenever landing changes or deploying a release.

> [!NOTE]
> Single source of truth for DGT/RGC normative rules, navigation budget, cold mastery invariants, and Spanish-first scaffolding lives in [`AGENTS.md`](../../../AGENTS.md). Do not duplicate those facts here—verify against `AGENTS.md` directly.

---

## 1. Pre-Landing Verification Checklist

Before staging or committing code:

1. **Spanish-First & Locked-Mode Scaffolding (`AGENTS.md`)**
   - All learner-facing content (questions, options, norm titles, trap warnings, flashcards) displays in authentic Spanish; Russian translations stay hidden behind `[ 🇷🇺 ]` (`.translation-peek-badge`).
   - In locked modes (`Simulacro Real DGT`, `Misión de Hoy` `Reto sin 🇷🇺`), confirm **both** `[ 🇷🇺 ]` badges and `.vocab-token` hover tooltips are suppressed (`escapeHtml()`, not `tokenizeText()`).
2. **All-Surfaces & Modal Sync**
   - Any per-question field (`img`, `is_trap`, lock state) renders across all 6 surfaces: `Examen DGT`, `Topic Test / Sprint`, `Stream Infinito`, `Misión de Hoy`, `Mis Fallos / Cifras`, and `Topic Reader` (norm cards + inline `Ponte a prueba`).
   - `#simulator-modal` adds `.active` **before** calling `roadSim.render()` and `roadSim.updateUI()` synchronously; `#telemetry-modal` calls `updateTelemetryView()` on open.
   - Non-intrusive gamification: `localStorage['dgt_user_profile_v1']` persists cleanly; level-up modals never block mid-exam flows.
3. **Canonical Data & Visual Sync (Autonomous `file://` Bundle)**
   - Never hand-edit `data.js`, `data/knowledge_base_complete.json`, or `img` fields inside `data/tema_*_quiz.json`.
   - After any content or SVG change, run the canonical sync chain (never legacy `scripts/sync_data*.js`):
     ```powershell
     node scripts/add_dgt_visual_signs.js && node scripts/sync_all_topics.js
     ```
   - If answer options or `correct_index` changed, bump `version` in `data/knowledge_base_complete.json`.
4. **Visual Audit Procedure (Required Whenever SVGs or Canvas Diagrams Change)**
   - The markup gate (`verify_visual_svg_markup.js`) only checks SVG data-URI structure; `verify_visual_scene_geometry.js` enforces the mechanical scene rules (right-hand traffic, single projection, mounted signs, stop lines, direction cues on one-way roads). Neither catches semantic defects (wrong signal phases, signs that do not match the DGT catalogue, scenes that contradict the question text).
   - Procedure: (1) render all changed visuals to PNG card crops alongside their Spanish rule & question, (2) inspect crops visually (split into parallel batches if >15 visuals), (3) apply minimal correctness fixes in `scripts/add_dgt_visual_signs.js`, (4) regenerate + resync, (5) re-render and visually confirm every modified crop.
5. **Adjudicate Subagent Flags**
   - Every open question or caveat reported by a subagent (normative codes, tooltip behavior, test quirks) must be explicitly accepted, fixed, or rejected **before** merging to `master`.

---

## 2. Landing Multiple Branches (Wave Integration)

When merging 2+ feature branches into `master`:

1. Merge content/data branches first (usually fast-forward), then core engine (`StreamEngine`), then UI modes.
2. Expect merge conflicts in `package.json` (`test` / `test:unit` / `test:e2e` lines) and appended sections of `app.js` / `app.css` / `index.html`.
3. Audit shared lifecycle hooks across the merged diff:
   - `switchToTab()` (including modal delegation and `renderTopics()` refresh on return to `topics`)
   - Timer cleanup (`stopSimulacroTimer()`, `clearCifrasTimer()`) across every mode switch
   - Modal keyboard guards (`keydown` ignoring `Enter`/`Space` when `.reader-modal.active, .level-up-modal.active` is open)
   - `telemetry.js` handling every cold answer mode uniformly via `used_peek`
4. When 2+ branches touch `app.js` / UI, run **one full cross-feature consistency review** on the merged `master` diff before deploying.

---

## 3. Automated Test Suite Execution

Run the complete test suite on the exact commit you plan to land/deploy. **All suites must pass (0 failed)**—never deploy after running only targeted suites:

```powershell
npm test
```

- `npm run test:unit` runs all `tests/verify_*.js` data, coverage (Tema 0–13), normative, quiz-bank quality (`longestIsCorrect <= 42%`, balanced A/B/C, `is_trap` bounds), and offline visual-sign gates.
- `npm run test:e2e` runs all `tests/run_simulator_tests.js` and `tests/test_*.js` browser E2E suites (Canvas simulator modal, consolidated quiz, mobile portrait 390px, Stream SRS & tickets, Sprints / Mis Fallos / Cifras, Topic Reader, profile gamification, topic results export, Daily Mission & 3-axis readiness, telemetry & mappings, Simulacro Real DGT & Weak-Words flashcards).
- A new test suite is complete only when wired into `package.json` (`test` and `test:unit` or `test:e2e`).

> [!IMPORTANT]
> If any test fails, do **not** bypass it. Diagnose the root cause (including transition-timing races—wait on DOM/layout via `waitForFunction`, not fixed sleeps), fix it, and rerun full `npm test`.

---

## 4. Production Build Verification

Execute the local production asset build:

```powershell
npm run build
```

- Copies and pre-compresses (`gzip_static`) `index.html`, `app.css`, `app.js`, `canvas_simulator.js`, `telemetry.js`, and `data.js` into `dist/` with `build-info.json`.
- Confirms all required assets exist and build completes with exit code 0.

---

## 5. Git Cleanliness & Landing to Master

### 5.1. Inspect Working Tree, Stashes & Worktrees
```powershell
git status
git stash list
git worktree list
```
- `npm test` must leave `git status` completely clean (generated verification PNGs such as `tests/screenshots/mobile_portrait_verified.png` are untracked and ignored via `*.png` in `.gitignore`). If a test ever dirties tracked files, fix the test instead of working around it.
- Check `git stash list` so uncommitted fixes are not silently left behind before pushing.
- Ensure no scratch scripts, temporary crop PNGs, or accidental debug logs sit in the repository; clean up merged feature worktrees/branches when done.

### 5.2. Stage and Commit
Use Conventional Commits:
```powershell
git add <files>
git commit -m "<type>(<scope>): <concise description>"
```
Examples:
- `fix(visuals): resolve 28 SVG sign and road diagram correctness defects from visual audit`
- `feat(ui): slim the product down to 3 tabs with contextual simulator and telemetry modals`

### 5.3. Windows / PowerShell Notes
- Quote git stash refs: `git show 'stash@{0}'` (unquoted `{0}` is parsed by PowerShell).
- Use `foreach ($item in $list) { ... }`, not `for ($item in ...)`.
- Put environment assignments at the start of a chain separated by `;` (`$env:NODE_PATH="..."; node ... && node ...`), never right after `&&`.
- For non-trivial Node snippets containing brackets or spread syntax, use a scratch `.js` file instead of `node -e`.

---

## 6. Release & CI/CD via GitHub Actions + GHCR

Push and release **only** from a clean commit on which the full `npm test` and `npm run build` passed:

```powershell
git push origin main
```

### CI/CD Pipeline Mechanics (`.github/workflows/ci.yml`):
1. **Build & Unit Gates (`build`)**: Checks out the repository on `ubuntu-latest`, installs dependencies (`npm ci` with Node 20), runs `npm run test:unit`, and validates `node scripts/build_prod.js`.
2. **Container Build (`publish`, on `push` to `main`/`master`)**: Builds `./Containerfile` for `linux/amd64` with Buildx GHA caching (`provenance: false`, `sbom: false`) and OCI metadata labels (`org.opencontainers.image.source`, `org.opencontainers.image.revision`).
3. **GHCR Publish & Retention**: Pushes `ghcr.io/av-elier/permiso-b-trainer` tagged `main-<YYYYMMDDHHMMSS>-<short7sha>` (UTC) and `latest`, then prunes old container versions via `actions/delete-package-versions@v5` keeping at least 10 versions (`min-versions-to-keep: 10`).
4. **Live Routing**: Production deployment pulls from GHCR and serves traffic at **https://permiso-b.avelier.ru**.

---

## 7. Post-Deployment Smoke Verification

Verify the live deployment at 👉 **https://permiso-b.avelier.ru**:
1. **3-Tab Navigation** (desktop & mobile bottom bar): `🗺️ Ruta de Temas`, `📋 Examen DGT`, `📚 Glosario`.
2. **Lean Global Header**: displays `Nivel`, `XP`, `🔥 racha`, and the `📊` telemetry modal button (no decorative hearts).
3. **Home Hub (`Ruta de Temas`)**: `Misión de Hoy`, 3-axis `Preparación Real DGT`, quick-practice strip (`⚡ Stream Infinito`, `⚠️ Mis Fallos`, `🔢 Cifras y Plazos`), and compact topic cards (`📖 Lección` + `⚡ Sprint 10`, plus `🎮 Simulador` on Tema 6).
4. **Contextual Modals**:
   - `#simulator-modal` opens from the Tema 6 card/lesson/questions with direct canvas click/hover hit-testing.
   - `#telemetry-modal` opens from the header `📊` button with KPIs, raw topic results table, JSON export, and collapsed debug event log.
5. **Visual Signs & Scaffolding**:
   - Tema 9 SVG signs render both in Topic Reader (`Abrir lección` + `Ponte a prueba`) and in quizzes.
   - Intention-gated `[ 🇷🇺 ]` peeks work in guided modes and stay locked (with zero `.vocab-token` leaks) in `Simulacro Real DGT` and `Reto sin 🇷🇺`.
   - Zero uncaught console errors.
