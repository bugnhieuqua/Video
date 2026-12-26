// Build dark-obsidian CodeSnap 1920x1080 HyperFrames composition (index.html)
// for /Snap-Video verification test: Python input a, b and compute sum.
// Strict /Snap-Video rules:
//   - Only line number 1 is visible at t=0.0s; line numbers 2..N appear ONLY after Enter!
//   - Matte black #141517 macOS window on cool slate #AAB6C3 backdrop, #37D6B0 strings.
//   - Full local TTF fonts (JetBrains Mono + Be Vietnam Pro), WCAG AA contrast.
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

// Run real Python script with sample inputs (15, 27) to capture authentic output!
const pyFile = path.join(ROOT, "src", "tong.py");
const realOut = execFileSync("python", [pyFile], {
  input: "15\n27\n",
  encoding: "utf8",
  env: { ...process.env, PYTHONUTF8: "1" },
}).trim();
// Extract strictly the final printed sum result (strip piped input() prompts)
const cleanedOut = realOut.replace(/Nhập số [ab]:\s*/g, "").trim();
const finalResultLine = cleanedOut.split(/\r?\n/).pop() || "Tổng của 15 + 27 = 42";
console.log(`[INFO] Real Python output: ${finalResultLine}`);

// Code lines (exact text of src/tong.py)
const CODE_LINES = [
  [["a", "id"], [" = ", "op"], ["int", "fn"], ["(", "op"], ["input", "fn"], ["(", "op"], ['"Nhập số a: "', "str"], ["))", "op"]],
  [["b", "id"], [" = ", "op"], ["int", "fn"], ["(", "op"], ["input", "fn"], ["(", "op"], ['"Nhập số b: "', "str"], ["))", "op"]],
  [], // blank line 3
  [["tong", "id"], [" = ", "op"], ["a", "id"], [" + ", "op"], ["b", "id"]],
  [["print", "fn"], ["(", "op"], ["f", "kw"], ['"Tổng của {a} + {b} = {tong}"', "str"], [")", "op"]],
];

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const keyEvents = [];
const charSteps = [];
const lineTimes = {};
let t = 0.85;
let cid = 0;

const renderedLinesHtml = CODE_LINES.map((tokens, li) => {
  const ln = li + 1;
  lineTimes[ln] = { start: Number(t.toFixed(3)) };
  if (tokens.length === 0) {
    // Emit a real Enter keystroke on blank lines so next line number appears on Enter!
    keyEvents.push({ t: Number(t.toFixed(3)), kind: "enter" });
    t += 0.24;
    lineTimes[ln].end = Number(t.toFixed(3));
    return `<div class="code-row" id="row-${ln}"><span class="lnum">${ln}</span><span class="lcode">&nbsp;</span></div>`;
  }
  let inner = "";
  for (const [text, cls] of tokens) {
    for (const ch of text) {
      const id = `ch-${cid++}`;
      inner += `<span class="ch ${cls}" id="${id}">${ch === " " ? "&nbsp;" : esc(ch)}</span>`;
      const dt = ch === " " ? 0.042 : 0.056 + ((cid % 3) * 0.011);
      keyEvents.push({ t: Number(t.toFixed(3)), kind: ch === " " ? "space" : "key" });
      charSteps.push({ id, t: Number(t.toFixed(3)) });
      t += dt;
    }
  }
  keyEvents.push({ t: Number(t.toFixed(3)), kind: "enter" });
  lineTimes[ln].end = Number(t.toFixed(3));
  t += ln === 2 ? 0.42 : 0.28;
  return `<div class="code-row" id="row-${ln}"><span class="lnum">${ln}</span><span class="lcode">${inner}</span></div>`;
}).join("\n");

const CODE_DONE_T = Number(t.toFixed(3));
const TERM_OPEN_T = Number((CODE_DONE_T + 1.25).toFixed(3));

// Build realistic interactive terminal sequence
function makeTyped(text, prefix, startT, stepDt = 0.085) {
  let ct = startT;
  const steps = [];
  const html = [...text].map((ch, idx) => {
    const id = `${prefix}-${idx}`;
    steps.push({ id, t: Number(ct.toFixed(3)) });
    keyEvents.push({ t: Number(ct.toFixed(3)), kind: ch === " " ? "space" : "key" });
    ct += stepDt;
    return `<span class="tch" id="${id}">${ch === " " ? "&nbsp;" : esc(ch)}</span>`;
  }).join("");
  const enterT = Number((ct + 0.14).toFixed(3));
  keyEvents.push({ t: enterT, kind: "enter" });
  return { html, steps, enterT };
}

const cmdSeq = makeTyped("python tong.py", "cmd", TERM_OPEN_T + 0.55, 0.075);
const PROMPT_A_T = Number((cmdSeq.enterT + 0.45).toFixed(3));
const inpASeq = makeTyped("15", "inpa", PROMPT_A_T + 0.65, 0.14);
const PROMPT_B_T = Number((inpASeq.enterT + 0.40).toFixed(3));
const inpBSeq = makeTyped("27", "inpb", PROMPT_B_T + 0.65, 0.14);
const RESULT_T = Number((inpBSeq.enterT + 0.42).toFixed(3));
const ROOT_DURATION = Number((RESULT_T + 3.2).toFixed(2));

const allTermSteps = [...cmdSeq.steps, ...inpASeq.steps, ...inpBSeq.steps];
const whooshes = [
  Number((lineTimes[1].start - 0.1).toFixed(3)),
  Number((TERM_OPEN_T - 0.08).toFixed(3)),
];

fs.writeFileSync(
  path.join(ROOT, "assets", "typing_events.json"),
  JSON.stringify(
    {
      rootDuration: ROOT_DURATION,
      codeDoneAt: CODE_DONE_T,
      termOpenAt: TERM_OPEN_T,
      renderDoneAt: RESULT_T,
      revealAt: RESULT_T,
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
    <title>CodeSnap Python — Nhập a, b và tính tổng</title>
    <script src="assets/gsap.min.js"></script>
    <style>
      @font-face { font-family: "JetBrains Mono"; font-weight: 400; font-style: normal; src: url("assets/fonts/JetBrainsMono-Regular.ttf") format("truetype"); }
      @font-face { font-family: "JetBrains Mono"; font-weight: 700; font-style: normal; src: url("assets/fonts/JetBrainsMono-Bold.ttf") format("truetype"); }
      @font-face { font-family: "Be Vietnam Pro"; font-weight: 600; font-style: normal; src: url("assets/fonts/BeVietnamPro-SemiBold.ttf") format("truetype"); }
      @font-face { font-family: "Be Vietnam Pro"; font-weight: 800; font-style: normal; src: url("assets/fonts/BeVietnamPro-ExtraBold.ttf") format("truetype"); }

      :root {
        --backdrop: #AAB6C3;
        --window-bg: #141517;
        --window-edge: #26292E;
        --lnum: #828894;
        --fg: #F4F2EE;
        --kw: #A2A7B0;
        --str: #37D6B0;
        --fn: #FFFFFF;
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

      #eyebrow {
        position: absolute; bottom: 22px; right: 56px;
        font-family: "JetBrains Mono", monospace;
        font-weight: 700; font-size: 16px; letter-spacing: 0.18em;
        text-transform: uppercase; color: #282C33;
        z-index: 20;
      }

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

      #titlebar {
        position: relative; z-index: 15;
        height: 68px; padding: 0 28px;
        display: flex; align-items: center; justify-content: space-between;
        background: #141517;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      }
      .dots { display: flex; gap: 14px; align-items: center; }
      .dot { width: 18px; height: 18px; border-radius: 50%; }
      .dot-r { background: #FF5F56; }
      .dot-y { background: #FFBD2E; }
      .dot-g { background: #27C93F; }
      #tab-name {
        position: absolute; left: 50%; transform: translateX(-50%);
        font-family: "Be Vietnam Pro", sans-serif; font-weight: 600;
        font-size: 20px; color: #9DA3AE; letter-spacing: 0.02em;
      }
      #status-pill {
        font-size: 15px; font-weight: 700; color: #37D6B0;
        background: rgba(55, 214, 176, 0.14);
        border: 1px solid rgba(55, 214, 176, 0.35);
        padding: 6px 16px; border-radius: 999px;
        opacity: 0;
      }

      #editor-viewport {
        position: absolute; top: 68px; left: 0; right: 0; bottom: 0;
        overflow: hidden; background: var(--window-bg);
      }
      #camera {
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        padding: 84px 72px 40px 64px;
        transform-origin: 0% 0%;
      }
      .code-row {
        display: flex; align-items: baseline;
        font-size: 40px; line-height: 1.9;
        white-space: nowrap;
        opacity: 0;
      }
      #row-1 { opacity: 1; }
      .lnum {
        width: 58px; margin-right: 36px;
        text-align: right; color: var(--lnum);
        font-weight: 400; font-size: 30px;
        flex-shrink: 0;
      }
      .lcode { display: inline-flex; align-items: baseline; }
      .ch { display: inline-block; opacity: 0; }
      .ch.kw { color: var(--kw); font-weight: 700; }
      .ch.id { color: var(--fg); font-weight: 700; }
      .ch.fn { color: var(--fn); font-weight: 700; }
      .ch.str { color: var(--str); font-weight: 700; }
      .ch.op { color: var(--op); font-weight: 700; }

      /* Integrated dark Terminal drawer */
      #terminal-panel {
        position: absolute; left: 0; right: 0; bottom: 0; height: 420px;
        background: #0D0E10;
        border-top: 2px solid #2C3037;
        padding: 28px 56px;
        z-index: 20;
        box-shadow: 0 -24px 50px rgba(0, 0, 0, 0.55);
      }
      #term-header {
        display: flex; align-items: center; gap: 14px;
        font-family: "Be Vietnam Pro", sans-serif;
        font-size: 16px; font-weight: 800; letter-spacing: 0.1em;
        text-transform: uppercase; color: #A6ACB6;
        margin-bottom: 22px;
      }
      #term-dot { width: 11px; height: 11px; border-radius: 50%; background: #37D6B0; }
      .term-line {
        font-size: 32px; line-height: 1.72; font-weight: 700;
        color: #F4F2EE; display: flex; align-items: center;
      }
      .prompt { color: #37D6B0; margin-right: 18px; }
      .term-prompt-out { color: #DCE0E5; font-weight: 400; margin-right: 12px; }
      .tch { opacity: 0; }
      #line-a, #line-b, #line-result { opacity: 0; }
      #line-result {
        margin-top: 18px;
        display: inline-flex; align-items: center;
        padding: 10px 26px; border-radius: 14px;
        background: rgba(55, 214, 176, 0.14);
        border: 2px solid #37D6B0;
        color: #5CF0CC;
        font-size: 36px; line-height: 1.4;
        box-shadow: 0 0 28px rgba(55, 214, 176, 0.22);
      }
      #term-cursor {
        display: inline-block; width: 16px; height: 34px;
        background: #37D6B0; margin-left: 6px; border-radius: 2px;
      }
      #done-glow {
        position: absolute; inset: 0; pointer-events: none;
        box-shadow: inset 0 0 80px rgba(55, 214, 176, 0.18);
        opacity: 0; z-index: 25;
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
              <div id="tab-name">tong.py — Python 3.11</div>
              <div id="status-pill">CHẠY THÀNH CÔNG</div>
            </div>

            <div id="editor-viewport" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow>
              <div id="camera" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow>
${renderedLinesHtml}
              </div>
            </div>

            <div id="terminal-panel" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow>
              <div id="term-header"><span id="term-dot"></span>Terminal · PowerShell</div>
              <div class="term-line"><span class="prompt">PS E:\\Video&gt;</span><span id="term-cmd">${cmdSeq.html}</span><span id="term-cursor"></span></div>
              <div class="term-line" id="line-a"><span class="term-prompt-out">Nhập số a:</span><span>${inpASeq.html}</span></div>
              <div class="term-line" id="line-b"><span class="term-prompt-out">Nhập số b:</span><span>${inpBSeq.html}</span></div>
              <div class="term-line" id="line-result">${esc(finalResultLine)}</div>
            </div>
            <div id="done-glow"></div>
          </div>
        </div>
        <div id="eyebrow">${CHANNEL}</div>
      </section>

      <audio id="master-audio" class="clip" src="assets/sfx/master_audio.mp3" volume="1.0"
             data-start="0" data-duration="${ROOT_DURATION}" data-track-index="20"></audio>
    </div>

    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });

      const CHAR_STEPS = ${JSON.stringify(charSteps)};
      const TERM_STEPS = ${JSON.stringify(allTermSteps)};
      const LT = ${JSON.stringify(lineTimes)};
      const CODE_DONE_T = ${CODE_DONE_T};
      const TERM_OPEN_T = ${TERM_OPEN_T};
      const CMD_ENTER_T = ${cmdSeq.enterT};
      const PROMPT_A_T = ${PROMPT_A_T};
      const PROMPT_B_T = ${PROMPT_B_T};
      const RESULT_T = ${RESULT_T};
      const ROOT_DURATION = ${ROOT_DURATION};

      // Initial deterministic state (only line 1 visible!)
      tl.set("#codesnap-card", { scale: 0.985, opacity: 1 }, 0);
      tl.set("#terminal-panel", { y: 440 }, 0);
      tl.set("#camera", { scale: 1.0, x: 0, y: 0 }, 0);
      tl.set("#row-1", { opacity: 1 }, 0);
      for (let ln = 2; ln <= 5; ln++) {
        tl.set("#row-" + ln, { opacity: 1 }, LT[ln - 1].end);
      }

      tl.to("#codesnap-card", { scale: 1, duration: 0.45, ease: "power3.out" }, 0);

      // Type code character by character
      CHAR_STEPS.forEach((s) => tl.set("#" + s.id, { opacity: 1 }, s.t));

      // Dynamic Camera Zoom-In / Pan / Zoom-Out
      tl.to("#camera", { scale: 1.32, x: -30, y: -42, duration: 0.72, ease: "power2.inOut" }, LT[1].start);
      tl.to("#camera", { scale: 1.24, x: -24, y: -158, duration: 0.70, ease: "power2.inOut" }, LT[4].start - 0.14);
      tl.to("#camera", { scale: 1.0, x: 0, y: 0, duration: 0.80, ease: "power3.inOut" }, CODE_DONE_T + 0.15);

      // Slide up Terminal drawer
      tl.to("#terminal-panel", { y: 0, duration: 0.50, ease: "power3.out" }, TERM_OPEN_T);
      tl.to("#camera", { scale: 0.82, x: 24, y: -30, duration: 0.50, ease: "power3.out" }, TERM_OPEN_T);
      tl.set("#tab-name", { textContent: "Terminal — python tong.py" }, TERM_OPEN_T + 0.08);

      // Blinking cursor on command line before Enter
      const cReps = Math.max(2, Math.floor((CMD_ENTER_T - TERM_OPEN_T) / 0.36));
      tl.to("#term-cursor", { opacity: 0, duration: 0.18, yoyo: true, repeat: cReps * 2 - 1, ease: "steps(1)" }, TERM_OPEN_T);
      tl.set("#term-cursor", { opacity: 0 }, CMD_ENTER_T);

      // Terminal typing steps + interactive prompts
      TERM_STEPS.forEach((s) => tl.set("#" + s.id, { opacity: 1 }, s.t));
      tl.to("#line-a", { opacity: 1, duration: 0.18 }, PROMPT_A_T);
      tl.to("#line-b", { opacity: 1, duration: 0.18 }, PROMPT_B_T);

      // Highlight final sum result cleanly!
      tl.fromTo("#line-result", { opacity: 0, y: 12, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.4)" }, RESULT_T);
      tl.to("#status-pill", { opacity: 1, duration: 0.35 }, RESULT_T);
      tl.to("#done-glow", { opacity: 1, duration: 0.55 }, RESULT_T);
      tl.to("#done-glow", { opacity: 0.35, duration: 1.0, ease: "sine.inOut" }, RESULT_T + 0.7);
      tl.to("#codesnap-card", { scale: 0.98, duration: 0.65, ease: "power2.inOut" }, ROOT_DURATION - 0.75);

      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;

fs.writeFileSync(path.join(ROOT, "index.html"), html, "utf8");
console.log(`[OK] Built index.html | codeDone=${CODE_DONE_T}s | termOpen=${TERM_OPEN_T}s | result=${RESULT_T}s | ROOT_DURATION=${ROOT_DURATION}s`);
