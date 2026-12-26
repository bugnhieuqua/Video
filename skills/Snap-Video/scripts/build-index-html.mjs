// Build dark-obsidian CodeSnap 1920x1080 HyperFrames composition (index.html)
// + exact deterministic typing_events.json for generate-audio.py.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(ROOT, "..", "..");

function loadEnv() {
  const raw = fs.readFileSync(path.join(REPO_ROOT, ".env"), "utf8");
  const env = {};
  for (const line of raw.split("\n")) {
    const m = line.trim().match(/^([A-Z_]+)=(.*)$/);
    if (m) env[m[1]] = m[2].trim();
  }
  return env;
}

const ENV = loadEnv();
const CHANNEL = ENV.CHANNEL || "THANG DAI IT";
const FFPROBE = process.env.FFPROBE_PATH || (fs.existsSync("E:\\Video\\ffmpeg\\bin\\ffprobe.exe") ? "E:\\Video\\ffmpeg\\bin\\ffprobe.exe" : "ffprobe");

const manimVid = path.join(ROOT, "assets", "video", "manim_output.mp4");
const manimDur = Number(
  execFileSync(FFPROBE, [
    "-v", "error", "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1", manimVid,
  ]).toString().trim(),
);
console.log(`[INFO] Real Manim Video.mp4 duration = ${manimDur.toFixed(3)}s`);

// Exact Python code lines from user request (mp4.py)
// Each token is [text, cssClass] matching user's dark CodeSnap screenshot colors!
const CODE_LINES = [
  [
    ["from", "kw"], [" manim ", "id"], ["import", "kw"], [" *", "op"],
  ],
  [
    ["class", "kw"], [" ", "id"], ["Video", "cls"], ["(", "op"], ["Scene", "cls"], ["):", "op"],
  ],
  [
    ["    ", "id"], ["def", "kw"], [" ", "id"], ["construct", "fn"], ["(", "op"], ["self", "arg"], ["):", "op"],
  ],
  [
    ["        c = ", "id"], ["Circle", "cls"], ["(", "op"], ["color=", "arg"], ["GREEN", "const"], [", fill_opacity=", "arg"], ["0.5", "num"], [")", "op"],
  ],
  [
    ["        self.", "id"], ["play", "fn"], ["(", "op"], ["Create", "cls"], ["(c))", "op"],
  ],
  [], // blank line 6
  [], // blank line 7
  [
    ["        s = ", "id"], ["Square", "cls"], ["(", "op"], ["color=", "arg"], ["BLUE", "const"], [", fill_opacity=", "arg"], ["0.5", "num"], [")", "op"],
  ],
  [
    ["        self.", "id"], ["play", "fn"], ["(", "op"], ["Transform", "cls"], ["(c, s))", "op"],
  ],
  [
    ["        self.", "id"], ["play", "fn"], ["(", "op"], ["Rotate", "cls"], ["(c, ", "op"], ["PI", "const"], ["))", "op"],
  ],
  [], // blank line 11
  [
    ["        t = ", "id"], ["Text", "cls"], ["(", "op"], ['"CHÀO MỪNG NHÀ VUA TRỞ LẠI!"', "str"], [", font=", "arg"], ["'Arial'", "str"], [", font_size=", "arg"], ["40", "num"], [")", "op"],
  ],
  [
    ["        self.", "id"], ["play", "fn"], ["(", "op"], ["Transform", "cls"], ["(c, t))", "op"],
  ],
  [], // blank line 14
  [
    ["        self.", "id"], ["wait", "fn"], ["(", "op"], ["2", "num"], [")", "op"],
  ],
];

// Deterministic character-by-character typing schedule (~15s code typing)
const keyEvents = [];
const charSteps = []; // { id, t }
let t = 0.85;
let cid = 0;

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Track exact start/end time of each line for smooth camera zoom/pan!
const lineTimes = {};
const renderedLinesHtml = CODE_LINES.map((tokens, li) => {
  const ln = li + 1;
  lineTimes[ln] = { start: t };
  let inner = "";
  if (tokens.length === 0) {
    // Emit a real Enter keystroke on blank lines so each new line number appears with Enter!
    keyEvents.push({ t: Number(t.toFixed(3)), kind: "enter" });
    t += 0.14;
    lineTimes[ln].end = Number(t.toFixed(3));
    return `<div class="code-row" id="row-${ln}"><span class="lnum">${ln}</span><span class="lcode">&nbsp;</span></div>`;
  }

  for (const [text, cls] of tokens) {
    for (const ch of text) {
      const id = `ch-${cid++}`;
      inner += `<span class="ch ${cls}" id="${id}">${ch === " " ? "&nbsp;" : esc(ch)}</span>`;
      const isLeadingSpace = ch === " " && text.trim() === "";
      // Fast dramatic typing rhythm: snappy on leading spaces, crisp on code
      const dt = isLeadingSpace ? 0.012 : ch === " " ? 0.032 : 0.038 + ((cid % 3) * 0.008);
      if (!isLeadingSpace) {
        keyEvents.push({ t: Number(t.toFixed(3)), kind: ch === " " ? "space" : "key" });
      }
      charSteps.push({ id, t: Number(t.toFixed(3)) });
      t += dt;
    }
  }
  keyEvents.push({ t: Number(t.toFixed(3)), kind: "enter" });
  lineTimes[ln].end = t;
  // Tiny natural breath after key blocks
  t += (ln === 5 || ln === 10 || ln === 13) ? 0.34 : 0.14;
  return `<div class="code-row" id="row-${ln}"><span class="lnum">${ln}</span><span class="lcode">${inner}</span></div>`;
}).join("\n");

const CODE_DONE_T = Number(t.toFixed(3));
// Zoom-out hold to admire full completed mp4.py
const TERM_OPEN_T = Number((CODE_DONE_T + 1.35).toFixed(3));

// Terminal typing: `manim -pqk mp4.py Video`
const TERM_CMD = "manim -pqk mp4.py Video";
const termSteps = [];
let tt = TERM_OPEN_T + 0.55;
const termCharsHtml = [...TERM_CMD].map((ch, idx) => {
  const id = `tch-${idx}`;
  termSteps.push({ id, t: Number(tt.toFixed(3)) });
  keyEvents.push({ t: Number(tt.toFixed(3)), kind: ch === " " ? "space" : "key" });
  tt += ch === " " ? 0.055 : 0.062;
  return `<span class="tch" id="${id}">${ch === " " ? "&nbsp;" : esc(ch)}</span>`;
}).join("");
const TERM_ENTER_T = Number((tt + 0.12).toFixed(3));
keyEvents.push({ t: TERM_ENTER_T, kind: "enter" });

// Authentic Manim v0.22.1 log stream lines
const TERM_LOGS = [
  { t: TERM_ENTER_T + 0.35, text: "Manim Community v0.22.1", cls: "log-head" },
  { t: TERM_ENTER_T + 0.72, text: "INFO     Animation 0 : Create(Circle)          100% [60/60]", cls: "log-ok" },
  { t: TERM_ENTER_T + 1.18, text: "INFO     Animation 1 : Transform(Circle)       100% [60/60]", cls: "log-ok" },
  { t: TERM_ENTER_T + 1.62, text: "INFO     Animation 2 : Rotate(Circle)          100% [60/60]", cls: "log-ok" },
  { t: TERM_ENTER_T + 2.08, text: "INFO     Animation 3 : Transform(Circle→Text)  100% [60/60]", cls: "log-ok" },
  { t: TERM_ENTER_T + 2.48, text: "INFO     Combining to Movie file (3840x2160 @ 60fps)...", cls: "log-dim" },
  { t: TERM_ENTER_T + 2.95, text: "INFO     File ready at media/videos/mp4/2160p60/Video.mp4", cls: "log-done" },
];
const RENDER_DONE_T = Number((TERM_ENTER_T + 2.98).toFixed(3));

// Manim preview opens cleanly after letting viewer read the real render log!
const PREVIEW_START_T = Number((RENDER_DONE_T + 1.55).toFixed(3));
const PREVIEW_END_T = Number((PREVIEW_START_T + manimDur).toFixed(3));
// Manim Video.mp4 (6s animation + 1.8s cloned final-frame hold = 7.8s)
const REVEAL_AT = Number((PREVIEW_START_T + 3.9).toFixed(3));
const ROOT_DURATION = Number((PREVIEW_END_T - 0.15).toFixed(2));

const whooshes = [
  Number((lineTimes[1].start - 0.1).toFixed(3)),
  Number((TERM_OPEN_T - 0.08).toFixed(3)),
  Number((PREVIEW_START_T - 0.18).toFixed(3)),
];

// Write typing_events.json for generate-audio.py
fs.writeFileSync(
  path.join(ROOT, "assets", "typing_events.json"),
  JSON.stringify(
    {
      rootDuration: ROOT_DURATION,
      codeDoneAt: CODE_DONE_T,
      termOpenAt: TERM_OPEN_T,
      renderDoneAt: RENDER_DONE_T,
      previewStartAt: PREVIEW_START_T,
      manimDur,
      revealAt: REVEAL_AT,
      whooshes,
      keys: keyEvents,
    },
    null,
    2,
  ),
);

const html = `<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>Manim CodeSnap — CHÀO MỪNG NHÀ VUA TRỞ LẠI!</title>
    <script src="assets/gsap.min.js"></script>
    <style>
      @font-face { font-family: "JetBrains Mono"; font-weight: 400; font-style: normal; src: url("assets/fonts/JetBrainsMono-Regular.ttf") format("truetype"); }
      @font-face { font-family: "JetBrains Mono"; font-weight: 700; font-style: normal; src: url("assets/fonts/JetBrainsMono-Bold.ttf") format("truetype"); }
      @font-face { font-family: "Be Vietnam Pro"; font-weight: 600; font-style: normal; src: url("assets/fonts/BeVietnamPro-SemiBold.ttf") format("truetype"); }
      @font-face { font-family: "Be Vietnam Pro"; font-weight: 800; font-style: normal; src: url("assets/fonts/BeVietnamPro-ExtraBold.ttf") format("truetype"); }

      :root {
        /* Exact palette matched to user's CodeSnap sample screenshot */
        --backdrop: #AAB6C3;
        --window-bg: #141517;
        --window-edge: #26292E;
        --lnum: #828894;
        --fg: #F4F2EE;
        --kw: #A2A7B0;
        --str: #37D6B0;
        --const: #9EE3CF;
        --num: #E8C98F;
        --arg: #DCE0E5;
        --cls: #FFFFFF;
        --fn: #F4F2EE;
        --op: #B4BAC2;
      }

      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body {
        width: 1920px; height: 1080px; overflow: hidden;
        background: var(--backdrop);
        font-family: "JetBrains Mono", monospace;
        color: var(--fg);
        user-select: none;
        -webkit-font-smoothing: antialiased;
      }
      #root {
        position: relative; width: 1920px; height: 1080px;
        background: radial-gradient(circle at 50% 45%, #B8C4D1 0%, #AAB6C3 60%, #99A6B4 100%);
        overflow: hidden;
      }
      .clip { position: absolute; inset: 0; }

      /* Subtle brand watermark outside CodeSnap window (synced via sync-channel.mjs) */
      #eyebrow {
        position: absolute; bottom: 22px; right: 56px;
        font-family: "JetBrains Mono", monospace;
        font-weight: 700; font-size: 16px; letter-spacing: 0.18em;
        text-transform: uppercase; color: #282C33;
        z-index: 20;
      }

      /* CodeSnap window frame — deep matte obsidian black card floating on cool slate-gray */
      #codesnap-wrap {
        position: absolute; inset: 0;
        display: flex; align-items: center; justify-content: center;
        padding: 58px 86px;
      }

      #codesnap-card {
        position: relative;
        width: 1660px; height: 936px;
        background: var(--window-bg);
        border: 1.5px solid var(--window-edge);
        border-radius: 18px;
        box-shadow: 0 34px 80px rgba(0, 0, 0, 0.44), 0 8px 20px rgba(0, 0, 0, 0.25);
        overflow: hidden;
      }

      /* macOS titlebar */
      #titlebar {
        position: relative; z-index: 15;
        height: 66px; padding: 0 28px;
        display: flex; align-items: center; justify-content: space-between;
        background: #141517;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      }
      .dots { display: flex; gap: 14px; align-items: center; }
      .dot { width: 18px; height: 18px; border-radius: 50%; }
      .dot-r { background: #FF5F56; }
      .dot-y { background: #FFBD2E; }
      .dot-g { background: #27C93F; }
      #tab-name {
        position: absolute; left: 50%; transform: translateX(-50%);
        font-family: "Be Vietnam Pro", sans-serif; font-weight: 600;
        font-size: 19px; color: #8A8F98; letter-spacing: 0.02em;
      }
      #status-pill {
        font-size: 15px; font-weight: 700; color: #37D6B0;
        background: rgba(55, 214, 176, 0.12);
        border: 1px solid rgba(55, 214, 176, 0.28);
        padding: 6px 14px; border-radius: 999px;
        opacity: 0;
      }

      /* Camera zoom viewport for code editor */
      #editor-viewport {
        position: absolute; top: 66px; left: 0; right: 0; bottom: 0;
        overflow: hidden;
        background: var(--window-bg);
      }
      #camera {
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        padding: 36px 56px 40px 44px;
        transform-origin: 0% 0%;
      }

      .code-row {
        display: flex; align-items: baseline;
        font-size: 25.5px; line-height: 1.72;
        white-space: nowrap;
        opacity: 0;
      }
      #row-1 { opacity: 1; }
      .lnum {
        width: 50px; margin-right: 28px;
        text-align: right; color: var(--lnum);
        font-weight: 400; font-size: 22px;
        flex-shrink: 0;
      }
      .lcode { display: inline-flex; align-items: baseline; }
      .ch { display: inline-block; opacity: 0; }
      .ch.kw { color: var(--kw); font-weight: 700; }
      .ch.id { color: var(--fg); font-weight: 700; }
      .ch.cls { color: var(--cls); font-weight: 700; }
      .ch.fn { color: var(--fn); font-weight: 700; }
      .ch.str { color: var(--str); font-weight: 700; }
      .ch.const { color: var(--const); font-weight: 700; }
      .ch.num { color: var(--num); font-weight: 700; }
      .ch.arg { color: var(--arg); font-weight: 400; }
      .ch.op { color: var(--op); font-weight: 700; }

      /* Integrated dark Terminal drawer */
      #terminal-panel {
        position: absolute; left: 0; right: 0; bottom: 0; height: 420px;
        background: #0D0E10;
        border-top: 2px solid #2C3037;
        padding: 24px 44px;
        z-index: 20;
        box-shadow: 0 -24px 50px rgba(0, 0, 0, 0.55);
      }
      #term-header {
        display: flex; align-items: center; gap: 14px;
        font-family: "Be Vietnam Pro", sans-serif;
        font-size: 16px; font-weight: 800; letter-spacing: 0.1em;
        text-transform: uppercase; color: #A6ACB6;
        margin-bottom: 18px;
      }
      #term-dot { width: 10px; height: 10px; border-radius: 50%; background: #37D6B0; }
      #term-cmd-line {
        font-size: 31px; line-height: 1.5; font-weight: 700;
        color: #FFFFFF; margin-bottom: 16px;
        display: flex; align-items: center;
      }
      .prompt { color: #37D6B0; margin-right: 16px; }
      .tch { opacity: 0; }
      #term-cursor {
        display: inline-block; width: 15px; height: 32px;
        background: #37D6B0; margin-left: 4px;
        border-radius: 2px;
      }
      .term-log {
        font-size: 21px; line-height: 1.6;
        opacity: 0; transform: translateY(6px);
      }
      .log-head { color: #FFFFFF; font-weight: 700; }
      .log-ok { color: #9EE3CF; }
      .log-dim { color: #8E9298; }
      .log-done { color: #37D6B0; font-weight: 700; }

      /* Fullscreen Manim 4K Preview layer aligned over the CodeSnap card body (direct child of #root so <video> is never nested inside another timed section!) */
      #preview-panel {
        position: absolute; top: 138px; left: 130px; width: 1660px; height: 870px;
        border-radius: 0 0 18px 18px;
        overflow: hidden;
        background: #000000;
        z-index: 30;
        display: flex; align-items: center; justify-content: center;
        opacity: 0;
      }
      #manim-video {
        width: 100%; height: 100%;
        object-fit: contain;
        background: #000000;
      }
      #king-glow {
        position: absolute; inset: 0; pointer-events: none;
        box-shadow: inset 0 0 110px rgba(55, 214, 176, 0.25);
        opacity: 0;
      }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-width="1920" data-height="1080" data-duration="${ROOT_DURATION}">
      <section id="scene" class="clip" data-start="0" data-duration="${ROOT_DURATION}" data-track-index="1" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow>
        <div id="codesnap-wrap">
          <div id="codesnap-card" data-layout-allow-overflow>
            <div id="titlebar" data-layout-allow-overlap data-layout-allow-occlusion>
              <div class="dots">
                <span class="dot dot-r"></span>
                <span class="dot dot-y"></span>
                <span class="dot dot-g"></span>
              </div>
              <div id="tab-name">mp4.py — Manim Studio</div>
              <div id="status-pill">4K 60fps READY</div>
            </div>

            <div id="editor-viewport" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow>
              <div id="camera" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow>
${renderedLinesHtml}
              </div>
            </div>

            <div id="terminal-panel" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow>
              <div id="term-header"><span id="term-dot"></span>Terminal · PowerShell</div>
              <div id="term-cmd-line"><span class="prompt">PS E:\\Video&gt;</span><span id="term-typed">${termCharsHtml}</span><span id="term-cursor"></span></div>
              <div id="term-logs">
${TERM_LOGS.map((l, i) => `                <div class="term-log ${l.cls}" id="tlog-${i}">${esc(l.text)}</div>`).join("\n")}
              </div>
            </div>
          </div>
        </div>
        <div id="eyebrow">${CHANNEL}</div>
      </section>

      <div id="preview-panel">
        <video id="manim-video" class="clip" src="assets/video/manim_output.mp4" muted playsinline
               data-start="${PREVIEW_START_T}" data-duration="${manimDur}" data-track-index="5"></video>
        <div id="king-glow"></div>
      </div>

      <audio id="master-audio" class="clip" src="assets/sfx/master_audio.mp3" volume="1.0"
             data-start="0" data-duration="${ROOT_DURATION}" data-track-index="20"></audio>
    </div>

    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });

      const CHAR_STEPS = ${JSON.stringify(charSteps)};
      const TERM_STEPS = ${JSON.stringify(termSteps)};
      const TERM_LOGS = ${JSON.stringify(TERM_LOGS)};
      const LT = ${JSON.stringify(lineTimes)};
      const CODE_DONE_T = ${CODE_DONE_T};
      const TERM_OPEN_T = ${TERM_OPEN_T};
      const TERM_ENTER_T = ${TERM_ENTER_T};
      const RENDER_DONE_T = ${RENDER_DONE_T};
      const PREVIEW_START_T = ${PREVIEW_START_T};
      const REVEAL_AT = ${REVEAL_AT};
      const ROOT_DURATION = ${ROOT_DURATION};

      // Subtle CodeSnap card entrance (frame 0 already rich & visible!)
      tl.set("#codesnap-card", { scale: 0.985, opacity: 1 }, 0);
      tl.set("#terminal-panel", { y: 440 }, 0);
      tl.set("#preview-panel", { scale: 0.86, opacity: 0 }, 0);
      tl.to("#codesnap-card", { scale: 1, duration: 0.45, ease: "power3.out" }, 0);

      // Reveal each new line number ONLY after Enter is pressed on the previous line!
      tl.set("#row-1", { opacity: 1 }, 0);
      for (let ln = 2; ln <= 15; ln++) {
        tl.set("#row-" + ln, { opacity: 1 }, LT[ln - 1].end);
      }

      // Reveal every character deterministically on exact keystroke timestamps
      CHAR_STEPS.forEach((s) => tl.set("#" + s.id, { opacity: 1 }, s.t));

      // Dynamic Zoom-In / Pan / Zoom-Out Camera Choreography!
      // Row height ~ 49.9px, starting y ~ 36px inside #editor-viewport (1660 x 870)
      tl.set("#camera", { scale: 1.0, x: 0, y: 0 }, 0);

      // 1) Zoom in snugly on lines 1-5 (import + Circle + Create)
      tl.to("#camera", { scale: 1.32, x: -16, y: -6, duration: 0.72, ease: "power2.inOut" }, LT[1].start);

      // 2) Smooth pan downward for lines 8-10 (Square + Transform + Rotate)
      tl.to("#camera", { scale: 1.32, x: -16, y: -200, duration: 0.68, ease: "power2.inOut" }, LT[8].start - 0.12);

      // 3) Zoom smoothly on line 12 (Text "CHÀO MỪNG NHÀ VUA TRỞ LẠI!") keeping 100% of line visible!
      tl.to("#camera", { scale: 1.15, x: -12, y: -260, duration: 0.72, ease: "power2.inOut" }, LT[12].start - 0.12);

      // 4) Hold briefly, then smooth Zoom-Out to reveal the entire finished mp4.py!
      tl.to("#camera", { scale: 1.0, x: 0, y: 0, duration: 0.80, ease: "power3.inOut" }, CODE_DONE_T + 0.15);

      // 5) Slide up integrated Terminal drawer & zoom slightly up so code + terminal both read crisp
      tl.to("#terminal-panel", { y: 0, duration: 0.52, ease: "power3.out" }, TERM_OPEN_T);
      tl.to("#camera", { scale: 0.88, x: 18, y: -22, duration: 0.52, ease: "power3.out" }, TERM_OPEN_T);
      tl.set("#tab-name", { textContent: "Terminal — manim -pqk mp4.py Video" }, TERM_OPEN_T + 0.1);

      // Type manim -pqk mp4.py Video
      TERM_STEPS.forEach((s) => tl.set("#" + s.id, { opacity: 1 }, s.t));

      // Blinking terminal cursor during typing
      const cursorReps = Math.max(2, Math.floor((RENDER_DONE_T - TERM_OPEN_T) / 0.36));
      tl.to("#term-cursor", { opacity: 0, duration: 0.18, yoyo: true, repeat: cursorReps * 2 - 1, ease: "steps(1)" }, TERM_OPEN_T);
      tl.set("#term-cursor", { opacity: 0 }, TERM_ENTER_T);

      // Stream authentic Manim v0.22.1 render output
      TERM_LOGS.forEach((l, i) => {
        tl.to("#tlog-" + i, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }, l.t);
      });
      tl.to("#status-pill", { opacity: 1, duration: 0.35, ease: "power2.out" }, RENDER_DONE_T);

      // 6) Smoothly zoom-in Preview Player to FULLSCREEN inside the CodeSnap card & play real 4K Manim Video.mp4!
      tl.set("#tab-name", { textContent: "Video.mp4 — 3840×2160 @ 60fps" }, PREVIEW_START_T - 0.15);
      tl.to("#preview-panel", { opacity: 1, scale: 1.0, duration: 0.48, ease: "power3.out" }, PREVIEW_START_T - 0.15);

      // Celebratory subtle teal rim glow when "CHÀO MỪNG NHÀ VUA TRỞ LẠI!" lands!
      tl.to("#king-glow", { opacity: 1, duration: 0.55, ease: "power2.out" }, REVEAL_AT);
      tl.to("#king-glow", { opacity: 0.45, duration: 0.9, ease: "sine.inOut" }, REVEAL_AT + 0.7);

      // Subtle card zoom-out at the very end for cinematic finish
      tl.to("#codesnap-card", { scale: 0.975, duration: 0.75, ease: "power2.inOut" }, ROOT_DURATION - 0.9);

      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;

fs.writeFileSync(path.join(ROOT, "index.html"), html, "utf8");
console.log(
  `[OK] Built index.html | codeDone=${CODE_DONE_T}s | termOpen=${TERM_OPEN_T}s | previewStart=${PREVIEW_START_T}s | reveal=${REVEAL_AT}s | ROOT_DURATION=${ROOT_DURATION}s`,
);
