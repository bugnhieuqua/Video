import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SCENARIO } from "./scenario.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DURATIONS_FILE = path.join(ROOT, "assets", "vo", "durations.json");
const OUTPUT_HTML = path.join(ROOT, "index.html");

const UNIQUE_IMAGES = [
  { id: "ex-hw-cpu", src: "assets/examples/hardware/ex_hw_cpu.png", alt: "CPU" },
  { id: "ex-hw-ram", src: "assets/examples/hardware/ex_hw_ram.png", alt: "RAM" },
  { id: "ex-hw-ssd", src: "assets/examples/hardware/ex_hw_ssd.png", alt: "SSD" },
  { id: "ex-hw-gpu", src: "assets/examples/hardware/ex_hw_gpu.png", alt: "GPU" },
  { id: "ex-hw-monitor", src: "assets/examples/hardware/ex_hw_monitor.png", alt: "Monitor" },
  { id: "ex-hw-keyboard", src: "assets/examples/hardware/ex_hw_keyboard.png", alt: "Keyboard" },
  { id: "ex-hw-mainboard", src: "assets/examples/hardware/ex_hw_mainboard.png", alt: "Mainboard" },
  { id: "ex-sw-windows", src: "assets/examples/software/ex_sw_windows.png", alt: "Windows" },
  { id: "ex-sw-chrome", src: "assets/examples/software/ex_sw_chrome.png", alt: "Chrome" },
  { id: "ex-sw-word", src: "assets/examples/software/ex_sw_word.png", alt: "Word" },
  { id: "ex-sw-photoshop", src: "assets/examples/software/ex_sw_photoshop.png", alt: "Photoshop" },
  { id: "ex-sw-game", src: "assets/examples/software/ex_sw_game.png", alt: "Game" },
  { id: "ex-sw-zalo", src: "assets/examples/software/ex_sw_zalo.png", alt: "Zalo" },
  { id: "ex-sw-spotify", src: "assets/examples/software/ex_sw_spotify.png", alt: "Spotify" },
  { id: "ex-sw-driver", src: "assets/examples/software/ex_sw_driver.png", alt: "Driver" }
];

function buildHtml() {
  if (!fs.existsSync(DURATIONS_FILE)) {
    throw new Error(`durations.json not found at ${DURATIONS_FILE}`);
  }
  const durations = JSON.parse(fs.readFileSync(DURATIONS_FILE, "utf8"));

  let currentTime = 0.55;
  const GAP = 0.38;
  const schedule = [];

  for (const item of SCENARIO) {
    const dur = durations[item.id];
    if (!dur) throw new Error(`Missing duration for ${item.id}`);
    const start = parseFloat(currentTime.toFixed(2));
    const duration = parseFloat(dur.toFixed(2));
    const end = parseFloat((start + duration).toFixed(2));
    schedule.push({
      ...item,
      start,
      duration,
      end
    });
    currentTime = end + GAP;
  }

  const finalEnd = schedule[schedule.length - 1].end;
  const totalDuration = parseFloat((finalEnd + 1.5).toFixed(2));

  console.log(`Total lines: ${schedule.length}`);
  console.log(`Video duration: ${totalDuration}s (~${(totalDuration / 60).toFixed(1)} mins)`);

  const audioTags = schedule
    .map(
      (s) =>
        `      <audio data-hf-id="hf-vo-${s.id}" id="vo-${s.id}" src="assets/vo/${s.id}.mp3" data-start="${s.start}" data-duration="${s.duration}" data-track-index="20"></audio>`
    )
    .join("\n");

  const pillsLeft = schedule
    .filter((s) => s.pillL)
    .map(
      (s) => `              <div data-hf-id="hf-pill-l-${s.id}" id="pill-l-${s.id}" class="info-pill"><span data-hf-id="hf-tag-l-${s.id}" class="pill-tag tag-left">${s.pillL.tag}</span><div data-hf-id="hf-txt-l-${s.id}" class="pill-formula">${s.pillL.formula}</div><div data-hf-id="hf-desc-l-${s.id}" class="pill-desc">${s.pillL.desc}</div></div>`
    )
    .join("\n");

  const pillsRight = schedule
    .filter((s) => s.pillR)
    .map(
      (s) => `              <div data-hf-id="hf-pill-r-${s.id}" id="pill-r-${s.id}" class="info-pill"><span data-hf-id="hf-tag-r-${s.id}" class="pill-tag tag-right">${s.pillR.tag}</span><div data-hf-id="hf-txt-r-${s.id}" class="pill-formula">${s.pillR.formula}</div><div data-hf-id="hf-desc-r-${s.id}" class="pill-desc">${s.pillR.desc}</div></div>`
    )
    .join("\n");

  const captionLines = schedule
    .map((s) => {
      const extraClass = s.example && s.example.length > 0 ? " has-example" : "";
      return `          <div data-hf-id="hf-${s.id}" class="caption-line${extraClass}" id="${s.id}"><span data-hf-id="hf-text-${s.id}" class="caption-line-text">${s.text}</span></div>`;
    })
    .join("\n");

  const exampleImagesDeck = UNIQUE_IMAGES.map(
    (img) =>
      `          <img data-hf-id="hf-${img.id}" id="${img.id}" class="example-img" src="${img.src}" alt="${img.alt}" />`
  ).join("\n");

  let gsapStatements = `
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });

      // Initial state setup at t=0
      tl.set("#card-left", { x: -140, opacity: 0 }, 0);
      tl.set("#card-right", { x: 140, opacity: 0 }, 0);
      tl.set("#vs-badge", { scale: 0, opacity: 0 }, 0);
      tl.set("#caption-box", { y: 30, opacity: 0 }, 0);
      tl.set("#eyebrow", { opacity: 0 }, 0);
      tl.set("#avatar-host", { y: 80, opacity: 0 }, 0);
      tl.set(".info-pill", { opacity: 0, scale: 0.9 }, 0);
      tl.set("#pill-l-default", { opacity: 1, scale: 1 }, 0);
      tl.set("#pill-r-default", { opacity: 1, scale: 1 }, 0);
      tl.set(".caption-line", { opacity: 0, y: 15 }, 0);
      tl.set(".example-img", { display: "none", opacity: 0, scale: 0.85 }, 0);
      tl.set(".avatar-img", { opacity: 0 }, 0);
      tl.set("#avatar-neutral", { opacity: 1 }, 0);

      // Scene entrance animation
      tl.to("#card-left, #card-right", { x: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, 0.05);
      tl.to("#vs-badge", { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.8)" }, 0.15);
      tl.to("#caption-box", { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }, 0.2);
      tl.to("#eyebrow", { opacity: 1, duration: 0.3 }, 0.25);
      tl.to("#avatar-host", { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 0.2);
`;

  let currentHostPose = "avatar-neutral";
  let activePillL = "pill-l-default";
  let activePillR = "pill-r-default";

  for (let i = 0; i < schedule.length; i++) {
    const s = schedule[i];

    // Caption appear & disappear
    gsapStatements += `      // ${s.id} (${s.start}s -> ${s.end}s)
      tl.to("#${s.id}", { opacity: 1, y: 0, duration: 0.25, ease: "power2.out", overwrite: "auto" }, ${s.start});
      tl.to("#${s.id}", { opacity: 0, duration: 0.2, overwrite: "auto" }, ${s.end + 0.1});\n`;

    // Visual example deck reveal
    if (s.example && s.example.length > 0) {
      const selectors = s.example.map((id) => `#${id}`).join(", ");
      const count = s.example.length;
      let width = 175;
      let height = 175;
      if (count === 2) { width = 145; height = 145; }
      else if (count >= 4) { width = 110; height = 110; }

      gsapStatements += `      tl.set("${selectors}", { display: "block", width: ${width}, height: ${height} }, ${s.start});\n`;
      gsapStatements += `      tl.fromTo("${selectors}", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.5)", overwrite: "auto" }, ${s.start + 0.08});\n`;
      gsapStatements += `      tl.to("${selectors}", { opacity: 0, duration: 0.2, overwrite: "auto" }, ${s.end + 0.1});\n`;
      gsapStatements += `      tl.set("${selectors}", { display: "none" }, ${s.end + 0.32});\n`;
    }

    // Host pose switch
    const targetPose = `avatar-${s.host.replace("_", "-")}`;
    if (targetPose !== currentHostPose) {
      gsapStatements += `      tl.to("#${currentHostPose}", { opacity: 0, duration: 0.15, overwrite: "auto" }, ${s.start});\n`;
      gsapStatements += `      tl.to("#${targetPose}", { opacity: 1, duration: 0.15, overwrite: "auto" }, ${s.start});\n`;
      currentHostPose = targetPose;
    }
    gsapStatements += `      tl.fromTo("#avatar-inner", { y: 0 }, { y: -6, duration: ${(s.duration / 2).toFixed(2)}, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${s.start});\n`;

    // Card highlight state
    if (s.highlight === "left") {
      gsapStatements += `      tl.to("#card-left", { scale: 1.025, borderColor: "#c2185b", boxShadow: "0 20px 48px rgba(194, 24, 91, 0.25)", duration: 0.3, overwrite: "auto" }, ${s.start});\n`;
      gsapStatements += `      tl.to("#card-right", { scale: 0.98, borderColor: "#FFB6C9", boxShadow: "0 16px 36px rgba(0, 0, 0, 0.08)", duration: 0.3, overwrite: "auto" }, ${s.start});\n`;
    } else if (s.highlight === "right") {
      gsapStatements += `      tl.to("#card-right", { scale: 1.025, borderColor: "#004d40", boxShadow: "0 20px 48px rgba(0, 77, 64, 0.25)", duration: 0.3, overwrite: "auto" }, ${s.start});\n`;
      gsapStatements += `      tl.to("#card-left", { scale: 0.98, borderColor: "#FFB6C9", boxShadow: "0 16px 36px rgba(0, 0, 0, 0.08)", duration: 0.3, overwrite: "auto" }, ${s.start});\n`;
    } else {
      gsapStatements += `      tl.to(["#card-left", "#card-right"], { scale: 1, borderColor: "#FFB6C9", boxShadow: "0 16px 36px rgba(0, 0, 0, 0.08)", duration: 0.3, overwrite: "auto" }, ${s.start});\n`;
    }

    // Dynamic Pill update
    if (s.pillL) {
      const targetPillL = `pill-l-${s.id}`;
      if (targetPillL !== activePillL) {
        gsapStatements += `      tl.to("#${activePillL}", { opacity: 0, scale: 0.9, duration: 0.2, overwrite: "auto" }, ${s.start});\n`;
        gsapStatements += `      tl.to("#${targetPillL}", { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.4)", overwrite: "auto" }, ${s.start + 0.05});\n`;
        activePillL = targetPillL;
      }
    }
    if (s.pillR) {
      const targetPillR = `pill-r-${s.id}`;
      if (targetPillR !== activePillR) {
        gsapStatements += `      tl.to("#${activePillR}", { opacity: 0, scale: 0.9, duration: 0.2, overwrite: "auto" }, ${s.start});\n`;
        gsapStatements += `      tl.to("#${targetPillR}", { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.4)", overwrite: "auto" }, ${s.start + 0.05});\n`;
        activePillR = targetPillR;
      }
    }
  }

  // Outro fade
  gsapStatements += `
      // Outro fade
      tl.to("#scene", { opacity: 0, duration: 1.2, ease: "power2.inOut" }, ${finalEnd + 0.3});
      window.__timelines["main"] = tl;
`;

  const html = `<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=1080, height=1920">
    <title>So sánh công nghệ — Hardware vs Software (Máy Tính)</title>
    <script src="assets/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Be Vietnam Pro"; font-style: normal; font-weight: 700; font-display: swap; src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HS0Im86Rb0bcw.woff2) format("woff2"); unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
      @font-face { font-family: "Be Vietnam Pro"; font-style: normal; font-weight: 700; font-display: swap; src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HS0Im81Rb0.woff2) format("woff2"); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
      @font-face { font-family: "Be Vietnam Pro"; font-style: normal; font-weight: 900; font-display: swap; src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HS0Im86Rb0bcw.woff2) format("woff2"); unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
      @font-face { font-family: "Be Vietnam Pro"; font-style: normal; font-weight: 900; font-display: swap; src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HS0Im81Rb0.woff2) format("woff2"); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
      @font-face { font-family: "JetBrains Mono"; font-style: normal; font-weight: 700; font-display: swap; src: url(https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8L6tTNVOVgaY.woff2) format("woff2"); unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
      @font-face { font-family: "JetBrains Mono"; font-style: normal; font-weight: 700; font-display: swap; src: url(https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8L6tTOlOV.woff2) format("woff2"); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
      :root { --bg: #FFE4EC; --panel: #FFFFFF; --panel-edge: #FFB6C9; --fg: #1A1A1A; --fg-dim: #736B78; --accent-pink: #c2185b; --caption-bg: #FFF6C9; --caption-edge: #FFE082; }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: var(--bg); font-family: "Be Vietnam Pro", sans-serif; color: var(--fg); user-select: none; -webkit-font-smoothing: antialiased; }
      #root { position: relative; width: 1080px; height: 1920px; background: var(--bg); }
      .clip { position: absolute; inset: 0; }
      .glow { position: absolute; border-radius: 50%; filter: blur(80px); }
      #glow-top { top: 260px; left: 360px; width: 360px; height: 360px; background: radial-gradient(circle, rgba(255, 182, 201, 0.45) 0%, transparent 70%); }
      #glow-bottom { top: 1320px; left: 320px; width: 440px; height: 440px; background: radial-gradient(circle, rgba(255, 246, 201, 0.5) 0%, transparent 70%); }
      .card { position: absolute; top: 64px; width: 400px; height: 680px; border-radius: 24px; background: var(--panel); border: 3px solid var(--panel-edge); overflow: hidden; display: flex; flex-direction: column; align-items: center; box-shadow: 0 16px 36px rgba(0, 0, 0, 0.08); transform-origin: 50% 50%; will-change: transform, opacity; }
      #card-left { left: 120px; }
      #card-right { left: 560px; }
      .card-bg-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; z-index: 1; }
      .card-header { position: absolute; top: 18px; left: 0; right: 0; z-index: 2; display: flex; justify-content: center; }
      .card-title { font-weight: 900; font-size: 34px; letter-spacing: 0.05em; text-transform: uppercase; color: #1F1F1F; padding: 6px 18px; border-radius: 12px; background: rgba(255, 255, 255, 0.94); box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08); border: 1px solid rgba(255, 182, 201, 0.6); }
      .card-content-area { position: absolute; bottom: 20px; left: 14px; right: 14px; z-index: 2; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; }
      .card-dynamic-display { position: relative; width: 100%; height: 125px; }
      .info-pill { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; background: rgba(255, 255, 255, 0.95); border: 2px solid #FFB6C9; border-radius: 18px; padding: 8px 12px; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06); opacity: 0; will-change: opacity, transform; }
      .pill-tag { font-family: "JetBrains Mono", monospace; font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 4px; padding: 2px 8px; border-radius: 6px; }
      .tag-left { background: rgba(194, 24, 91, 0.12); color: #ad1457; }
      .tag-right { background: rgba(43, 85, 75, 0.14); color: #004d40; }
      .pill-formula { font-size: 20px; font-weight: 900; color: #1A1A1A; line-height: 1.25; }
      .pill-desc { font-size: 14px; font-weight: 700; color: #555555; line-height: 1.25; }
      #vs-badge { position: absolute; top: 355px; left: 485px; width: 110px; height: 110px; border-radius: 50%; background: #ad1457; display: grid; place-items: center; box-shadow: 0 10px 30px rgba(173, 20, 87, 0.45); border: 4px solid #ffffff; z-index: 10; transform-origin: 50% 50%; will-change: transform, opacity; }
      #vs-badge span { font-weight: 900; font-size: 36px; color: #ffffff; letter-spacing: 0.04em; }
      #eyebrow { position: absolute; top: 832px; left: 110px; width: 860px; text-align: center; font-family: "JetBrains Mono", monospace; font-weight: 700; font-size: 20px; letter-spacing: 0.16em; text-transform: uppercase; color: #4a2835; opacity: 0; }
      #caption-box { position: absolute; top: 872px; left: 110px; width: 860px; height: 370px; border-radius: 28px; background: var(--caption-bg); border: 3px solid var(--caption-edge); box-shadow: 0 16px 40px rgba(255, 182, 201, 0.45); display: flex; align-items: center; justify-content: center; padding: 16px 24px; overflow: hidden; }
      .caption-line { position: absolute; inset: 16px; display: flex; align-items: center; justify-content: center; text-align: center; opacity: 0; }
      .caption-line.has-example { align-items: flex-start; padding-top: 14px; }
      .caption-line-text { display: inline-block; max-width: 100%; text-align: center; font-weight: 900; font-size: 42px; line-height: 1.25; color: var(--fg); }
      .kw { display: inline-block; color: var(--accent-pink); transform-origin: 50% 50%; margin: 0 6px; font-weight: 900; }
      #example-deck { position: absolute; bottom: 22px; left: 20px; right: 20px; height: 185px; display: flex; align-items: center; justify-content: center; gap: 16px; z-index: 5; }
      .example-img { border-radius: 16px; background: #ffffff; border: 2px solid #FFB6C9; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08); object-fit: contain; display: none; will-change: transform, opacity; }
      #avatar-host { position: absolute; top: 1260px; left: 310px; width: 460px; height: 640px; opacity: 0; transform-origin: 50% 100%; }
      #avatar-inner { position: relative; width: 100%; height: 100%; transform-origin: 50% 90%; will-change: transform; }
      .avatar-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; object-position: bottom center; opacity: 0; will-change: opacity, transform; filter: drop-shadow(0 14px 28px rgba(0, 0, 0, 0.12)); }
    </style>
  </head>
  <body>
    <div data-hf-id="hf-root" id="root" data-composition-id="main" data-start="0" data-width="1080" data-height="1920" data-duration="${totalDuration}">
      <section data-hf-id="hf-scene" id="scene" class="clip" data-start="0" data-duration="${totalDuration}" data-track-index="1">
        <div data-hf-id="hf-glow-top" id="glow-top" class="glow"></div>
        <div data-hf-id="hf-glow-bottom" id="glow-bottom" class="glow"></div>

        <!-- top: comparison cards -->
        <div data-hf-id="hf-card-left" id="card-left" class="card">
          <img data-hf-id="hf-img-card-l" class="card-bg-img" src="assets/card_left_hardware.png" alt="Hardware" />
          <div data-hf-id="hf-hdr-left" class="card-header">
            <div data-hf-id="hf-tit-left" class="card-title">HARDWARE</div>
          </div>
          <div data-hf-id="hf-area-left" class="card-content-area">
            <div data-hf-id="hf-dyn-left" class="card-dynamic-display">
              <div data-hf-id="hf-pill-l0" id="pill-l-default" class="info-pill">
                <span data-hf-id="hf-tag-l0" class="pill-tag tag-left">KHÁI NIỆM</span>
                <div data-hf-id="hf-txt-l0" class="pill-formula">PHẦN CỨNG MÁY TÍNH</div>
                <div data-hf-id="hf-desc-l0" class="pill-desc">Cơ thể vật lý thiết bị</div>
              </div>
${pillsLeft}
            </div>
          </div>
        </div>

        <div data-hf-id="hf-card-right" id="card-right" class="card">
          <img data-hf-id="hf-img-card-r" class="card-bg-img" src="assets/card_right_software.png" alt="Software" />
          <div data-hf-id="hf-hdr-right" class="card-header">
            <div data-hf-id="hf-tit-right" class="card-title">SOFTWARE</div>
          </div>
          <div data-hf-id="hf-area-right" class="card-content-area">
            <div data-hf-id="hf-dyn-right" class="card-dynamic-display">
              <div data-hf-id="hf-pill-r0" id="pill-r-default" class="info-pill">
                <span data-hf-id="hf-tag-r0" class="pill-tag tag-right">KHÁI NIỆM</span>
                <div data-hf-id="hf-txt-r0" class="pill-formula">PHẦN MỀM MÁY TÍNH</div>
                <div data-hf-id="hf-desc-r0" class="pill-desc">Linh hồn &amp; tư duy xử lý</div>
              </div>
${pillsRight}
            </div>
          </div>
        </div>

        <div data-hf-id="hf-vs-badge" id="vs-badge"><span data-hf-id="hf-vs-text">VS</span></div>

        <!-- middle: captions -->
        <div data-hf-id="hf-eyebrow" id="eyebrow">ĐẠI THẮNG</div>
        <div data-hf-id="hf-caption-box" id="caption-box">
${captionLines}
          <div data-hf-id="hf-example-deck" id="example-deck">
${exampleImagesDeck}
          </div>
        </div>

        <!-- bottom: Quby host avatar (6 poses) -->
        <div data-hf-id="hf-avatar-host" id="avatar-host">
          <div data-hf-id="hf-avatar-inner" id="avatar-inner">
            <img data-hf-id="hf-img-neutral" id="avatar-neutral" class="avatar-img" src="assets/quby_neutral.png" alt="Quby Neutral" />
            <img data-hf-id="hf-img-point-left" id="avatar-point-left" class="avatar-img" src="assets/quby_point_left.png" alt="Quby Point Left" />
            <img data-hf-id="hf-img-point-right" id="avatar-point-right" class="avatar-img" src="assets/quby_point_right.png" alt="Quby Point Right" />
            <img data-hf-id="hf-img-point-down" id="avatar-point-down" class="avatar-img" src="assets/quby_point_down.png" alt="Quby Point Down" />
            <img data-hf-id="hf-img-shrug" id="avatar-shrug" class="avatar-img" src="assets/quby_shrug.png" alt="Quby Shrug" />
            <img data-hf-id="hf-img-nod" id="avatar-nod" class="avatar-img" src="assets/quby_nod.png" alt="Quby Nod" />
          </div>
        </div>
      </section>

      <!-- narration: 45 audio clips -->
${audioTags}
    </div>

    <script>
${gsapStatements}
    </script>
  </body>
</html>
`;

  fs.writeFileSync(OUTPUT_HTML, html, "utf8");
  console.log(`Generated ${OUTPUT_HTML} successfully! Total lines: ${html.split("\n").length}`);
}

buildHtml();
