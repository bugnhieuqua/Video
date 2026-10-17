# HyperFrames composition project (comparison-video series)

## Layout
- Series of independent HyperFrames projects under `videos/<slug>/` (own `package.json`, `index.html`, `assets/`, `scripts/`). Root files (`README*`, `DESIGN.md`, `vbee.md`, `vieneu.md`, `AGENTS.md`, `CLAUDE.md`) are shared.
- `DESIGN.md` is the fixed 3-zone layout/style contract — do not edit it; every video follows it.
- All `npm` commands run with cwd = `videos/<slug>/`, not repo root.
- One shared `.env` at repo root (TTS creds/config) — never per-video, never committed.

## Commands (cwd = videos/<slug>/)
- `npm run dev` — preview server is LONG-RUNNING; run in background, never foreground.
- `npm run check` — lint + runtime + layout + motion + contrast; run after every composition edit.
- `npm run render` / `npm run publish`
- HyperFrames is pinned to `@0.7.58` in scripts (`npx --yes hyperframes@0.7.58 ...`); use that, not latest.
- `npx hyperframes lint --verbose|--json`; `npx hyperframes docs <topic>`; `npx hyperframes snapshot . --frames 7`

## New video
- Use `.claude/skills/create-video/` (Claude Code) or `.agents/skills/create-video/` (Antigravity), or `node .claude/skills/create-video/scripts/scaffold.mjs <slug>` from repo root, then `npm install` in the new dir.
- Do not add `CLAUDE.md`/`AGENTS.md` inside `videos/<slug>/` (scaffold removes them); do not edit `DESIGN.md`.
- HyperFrames work: invoke the `/hyperframes` skill router first.

## Per-video structure
- `index.html` (root composition), `compositions/` (sub-compositions via `data-composition-src`), `meta.json`, `assets/vo/*.mp3` + `durations.json`, `scripts/generate-vo.mjs` + `scripts/sync-channel.mjs`, `renders/` + `snapshots/` (gitignored outputs).

## Composition rules
- Timed elements need `data-start`, `data-duration`, `data-track-index` AND `class="clip"`.
- Timelines must be paused and registered: `window.__timelines["id"] = gsap.timeline({ paused: true })`.
- Videos: `muted` + separate `<audio>` element.
- Sub-compositions via `data-composition-src="compositions/file.html"`.
- Deterministic only: no `Date.now()`, `Math.random()`, or network fetches.
- Fonts: embed Be Vietnam Pro + JetBrains Mono via `@font-face` + `unicode-range` in `<head>`; never a Google Fonts `<link>` (lint `google_fonts_import`); bare `font-family` silently falls back to broken embed.
- `#eyebrow` is rewritten from root `.env` `CHANNEL` by `sync-channel.mjs` via npm `pre*` hooks (predev/precheck/prerender/prepublish) — don't hardcode it; keep hooks wired.

## TTS / timing
- `generate-vo.mjs` reads root `.env` (`REPO_ROOT = ROOT/../../..`); `TTS_PROVIDER` = vieneu|edge|vbee. No per-video `.env`.
- `VOICE_CODE` defaults to `VBEE_VOICE_CODE || "n_hanoi_male_protrainer_education_vc"`; don't hardcode voice.
- Phonetic spelling only in TTS text (e.g. "Dev"→"Đép"); captions in `index.html` keep real spelling.
- Timing gaps: same beat 0.3-0.35s, beat change 0.4-0.45s; `capOut = start + dur + 0.25`; `ROOT_DURATION ≈ start[12] + dur[12] + 1.3`, must land 30-40s. Don't pad with longer gaps — add content.
- `ffprobe` (must be in PATH) measures real durations; never estimate.
- Info-level `content_overlap` during caption crossfade (~50ms) is expected in this template; confirm via snapshot, not a real overlap.

## Repo hygiene
- `.gitignore`: `videos/*` except an allowlist; `renders/`, `snapshots/`, `.hyperframes/`, `.thumbnails/`, `.waveform-cache/`, `node_modules/`, `.env` are not committed.
- Adding a video: add a row to `README.md` (and `README.EN.md`) video table; update the `.gitignore` allowlist.
- Never commit `.env` or print `VBEE_ACCESS_TOKEN`.

## References
- `DESIGN.md` (layout/color/font/motion), `vieneu.md`, `vbee.md`, skill `references/*`.
