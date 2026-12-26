// Build index.html & assets/vo/timing.json from real ffprobe durations + plan.md (28 lines).
import fs from "node:fs";
import path from "node:path";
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
const DUR_PATH = path.join(ROOT, "assets", "vo", "durations.json");
const DUR = JSON.parse(fs.readFileSync(DUR_PATH, "utf8"));

// Exact 28-line storyboard from plan.md
// pose maps original Quby codes to our 7 áo dài teacher poses
const SLIDES = [
  { n: 1,  part: 0, badge: "Mở đầu",      title: "Động cơ không bao giờ ngủ",                        sub: "Nhịp đập rộn ràng bên ngực trái bé mầm non",    img: "heart_pulse_intro.png",  pose: "teacher_neutral",     fx: "pulse",     sfx: "heartbeat_soft" },
  { n: 2,  part: 0, badge: "Giới thiệu",  title: "TRÁI TIM TRẺ MẦM NON",                             sub: "Môn Sinh lý học trẻ em mầm non",                img: "title_heart_icon.png",   pose: "teacher_right",       fx: "pop",       sfx: null },
  { n: 3,  part: 0, badge: "Lộ trình",    title: "4 mảnh ghép cốt lõi",                              sub: "1. Hình thể · 2. Cơ tim · 3. Nhịp đập · 4. Chăm sóc", img: "roadmap_4_steps.png", pose: "teacher_point_left", fx: "none",   sfx: null },
  { n: 4,  part: 1, badge: "Phần 1",      title: "KÍCH THƯỚC &amp; VỊ TRÍ",                          sub: "Trái tim bé nhỏ đến mức nào và nằm ở đâu?",     img: null,                     pose: "teacher_shrug",       fx: "chapter",   sfx: "whoosh_clean" },
  { n: 5,  part: 1, badge: "Phần 1 · Kích thước", title: "20–25g lúc sơ sinh",                       sub: "Xấp xỉ nắm tay bé (~0,9% trọng lượng cơ thể)",  img: "heart_fist_size.png",    pose: "teacher_point_right", fx: "none",      sfx: "pop_ui" },
  { n: 6,  part: 1, badge: "Phần 1 · Tăng trưởng", title: "2 năm đầu đời",                           sub: "Tăng trưởng nhanh nhất cả chiều dài &amp; dung tích", img: "heart_growth_chart.png", pose: "teacher_right", fx: "none",    sfx: null },
  { n: 7,  part: 1, badge: "Phần 1 · Vị trí",     title: "Sơ sinh: Dáng tròn, nằm ngang",            sub: "Cơ hoành còn đẩy lên cao",                      img: "heart_pos_newborn.png",  pose: "teacher_point_left",  fx: "rot_in_a",  sfx: "pop_ui" },
  { n: 8,  part: 1, badge: "Phần 1 · Vị trí",     title: "~1 tuổi: Nằm chéo, nghiêng trái",          sub: "Trọng lực &amp; nhịp thở kéo tim xoay dần",     img: "heart_pos_1yo.png",      pose: "teacher_point_right", fx: "rot_in_b",  sfx: "pop_ui" },
  { n: 9,  part: 1, badge: "Phần 1 · Vị trí",     title: "Từ 4 tuổi: Mỏm chếch trái ổn định",        sub: "Phổi nở rộng giúp cơ hoành hạ thấp",            img: "heart_pos_4yo.png",      pose: "teacher_nod",         fx: "rot_in_c",  sfx: "pop_ui" },
  { n: 10, part: 1, badge: "Phần 1 · Ghi nhớ",    title: "Liên tục thích nghi",                      sub: "Trái tim phát triển theo từng mốc vận động",    img: null,                     pose: "teacher_right",       fx: "focus",     sfx: null },
  { n: 11, part: 2, badge: "Phần 2",      title: "CẤU TẠO 4 NGĂN",                                   sub: "2 Tâm nhĩ ở trên · 2 Tâm thất ở dưới",          img: "heart_4_chambers.png",   pose: "teacher_point_left",  fx: "chapter",   sfx: "whoosh_clean" },
  { n: 12, part: 2, badge: "Phần 2 · Van tim",    title: "Hệ van tim 1 chiều",                       sub: "Đóng mở nhịp nhàng, giữ máu chảy đúng hướng",   img: "heart_valves_flow.png",  pose: "teacher_point_right", fx: "flow",      sfx: null },
  { n: 13, part: 2, badge: "Phần 2 · Cơ tim",     title: "Vách tim mỏng · Sợi cơ ngắn",              sub: "Mô đàn hồi giữa các thớ cơ đang hoàn thiện",    img: "myocardium_zoom.png",    pose: "teacher_point_down",  fx: "none",      sfx: null },
  { n: 14, part: 2, badge: "Phần 2 · Nuôi dưỡng", title: "Mạng mạch nuôi tim dày đặc",               sub: "Nguồn dinh dưỡng dồi dào cho tim đập liên tục", img: "coronary_network.png",   pose: "teacher_nod",         fx: "none",      sfx: null },
  { n: 15, part: 2, badge: "Phần 2 · Câu hỏi",    title: "Lực co bóp nhẹ → Thích nghi sao?",         sub: "Làm thế nào để bơm đủ máu nuôi cả cơ thể?",     img: null,                     pose: "teacher_shrug",       fx: "focus",     sfx: null },
  { n: 16, part: 3, badge: "Phần 3",      title: "NHỊP TIM &amp; TUẦN HOÀN SIÊU TỐC",                sub: "Đáp ứng nhu cầu O₂ &amp; chuyển hóa rất cao",   img: "heartbeat_wave.png",     pose: "teacher_right",       fx: "pulse",     sfx: "whoosh_clean" },
  { n: 17, part: 3, badge: "Phần 3 · Tần số",     title: "140–160 → 120–130 lần/phút",               sub: "Sơ sinh rất nhanh · 1 tuổi dịu dần",            img: "bpm_infant_1yo.png",     pose: "teacher_point_left",  fx: "bpm_a",     sfx: "pop_ui" },
  { n: 18, part: 3, badge: "Phần 3 · Tần số",     title: "5–6 tuổi: 95–100 lần/phút",                sub: "Cơ tim khỏe dần nên nhịp đập chậm hơn",         img: "bpm_5_6yo.png",          pose: "teacher_point_right", fx: "bpm_b",     sfx: "pop_ui" },
  { n: 19, part: 3, badge: "Phần 3 · Tuần hoàn",  title: "1 vòng tuần hoàn ~15 giây",                sub: "Nhịp nhanh + quãng mạch ngắn ở trẻ 3 tuổi",     img: "circulation_15s.png",    pose: "teacher_right",       fx: "none",      sfx: "pop_ui" },
  { n: 20, part: 3, badge: "Phần 3 · Lưu ý",      title: "Nhịp tim rất dễ dao động",                 sub: "Tăng vọt khi khóc to, sốt, xúc động, gắng sức", img: "bpm_fluctuation.png",    pose: "teacher_point_down",  fx: "none",      sfx: null },
  { n: 21, part: 3, badge: "Phần 3 · Thực hành",  title: "Mẹo đo mạch chính xác",                    sub: "Đo khi bé đang ngủ hoặc nằm chơi yên tĩnh",     img: "measure_pulse_sleep.png", pose: "teacher_nod",        fx: "none",      sfx: null },
  { n: 22, part: 4, badge: "Phần 4",      title: "4 NGUYÊN TẮC VÀNG Ở LỚP MẦM NON",                  sub: "Vận dụng sinh lý tim vào chăm sóc hàng ngày",   img: null,                     pose: "teacher_right",       fx: "chapter",   sfx: "whoosh_clean" },
  { n: 23, part: 4, badge: "Nguyên tắc 1",        title: "Vận động vừa sức",                         sub: "Xen kẽ vận động mạnh với khoảng nghỉ tĩnh",     img: "preschool_play_rest.png", pose: "teacher_point_left", fx: "none",      sfx: "tap_soft" },
  { n: 24, part: 4, badge: "Nguyên tắc 2",        title: "Thoáng khí &amp; Đồ rộng rãi",             sub: "Tuyệt đối không mặc đồ bó chặt vùng ngực bé",   img: "classroom_airy.png",     pose: "teacher_point_right", fx: "none",      sfx: "tap_soft" },
  { n: 25, part: 4, badge: "Nguyên tắc 3",        title: "Tâm lý an toàn, vui vẻ",                   sub: "Hạn chế la mắng gây hoảng sợ, quá tải tim",     img: "happy_teacher_kids.png", pose: "teacher_nod",         fx: "none",      sfx: "tap_soft" },
  { n: 26, part: 4, badge: "Nguyên tắc 4",        title: "Quan sát dấu hiệu mệt",                    sub: "Thở gấp, vã mồ hôi → Cho bé dừng nghỉ ngay",    img: "care_check_signs.png",   pose: "teacher_point_down",  fx: "none",      sfx: "tap_soft" },
  { n: 27, part: 4, badge: "Tổng kết",            title: "Hiểu sinh lý tim = Bảo vệ bé",             sub: "Mỗi giờ chơi, giờ học an toàn và khoa học",     img: "heart_shield_summary.png", pose: "teacher_right",     fx: "none",      sfx: "ding_gentle" },
  { n: 28, part: 4, badge: "Hẹn gặp lại",         title: "HẸN GẶP LẠI Ở TẬP TIẾP THEO!",             sub: "Cùng mình khám phá tiếp Hệ tuần hoàn nhé!",     img: "outro_circulatory.png",  pose: "teacher_nod",         fx: "confetti",  sfx: null },
];

// Check which host pose PNGs actually exist and fall back cleanly only if one is missing
const POSES = [
  "teacher_neutral",
  "teacher_right",
  "teacher_point_left",
  "teacher_point_right",
  "teacher_point_down",
  "teacher_nod",
  "teacher_shrug",
];
const hostFallback = (pose) => {
  const p = path.join(ROOT, "assets", "host", `${pose}.png`);
  if (fs.existsSync(p)) return pose;
  const order = {
    teacher_right: "teacher_point_right",
    teacher_point_left: "teacher_right",
    teacher_point_right: "teacher_right",
    teacher_point_down: "teacher_neutral",
    teacher_shrug: "teacher_neutral",
    teacher_nod: "teacher_neutral",
  };
  const alt = order[pose] || "teacher_neutral";
  if (fs.existsSync(path.join(ROOT, "assets", "host", `${alt}.png`))) return alt;
  return "teacher_neutral";
};

// Compute exact VO timeline
const timeline = [];
let cursor = 0.55;
for (let i = 0; i < SLIDES.length; i++) {
  const s = SLIDES[i];
  const key = `line-${String(s.n).padStart(2, "0")}`;
  const dur = DUR[key];
  if (typeof dur !== "number" || dur <= 0) {
    throw new Error(`Missing duration for ${key} in ${DUR_PATH}`);
  }
  if (i > 0) {
    const prevPart = SLIDES[i - 1].part;
    const gap = s.part !== prevPart ? 0.45 : 0.32;
    cursor = Number((cursor + gap).toFixed(3));
  }
  const start = Number(cursor.toFixed(3));
  const end = Number((start + dur).toFixed(3));
  timeline.push({ ...s, key, start, dur, end, resolvedPose: hostFallback(s.pose) });
  cursor = end;
}

const ROOT_DURATION = Number((timeline[timeline.length - 1].end + 2.2).toFixed(2));

// Save timing.json for generate-bgm-sfx.py ducking
fs.writeFileSync(
  path.join(ROOT, "assets", "vo", "timing.json"),
  JSON.stringify(
    {
      rootDuration: ROOT_DURATION,
      lines: timeline.map((t) => ({ n: t.n, key: t.key, start: t.start, dur: t.dur, end: t.end })),
    },
    null,
    2,
  ),
);

const existingPoses = POSES.filter((p) => fs.existsSync(path.join(ROOT, "assets", "host", `${p}.png`)));
const missingPoses = POSES.filter((p) => !existingPoses.includes(p));
if (missingPoses.length) {
  console.warn("[WARN] Missing teacher poses (using fallback):", missingPoses.join(", "));
}

// Deterministic confetti items (NO Math.random!)
const CONFETTI_COLORS = ["#E85D75", "#1F7A6E", "#F2A649", "#4A90C2", "#F7A7B6", "#7FC4B5"];
const confettiHtml = Array.from({ length: 28 }, (_, i) => {
  const x = 60 + ((i * 37) % 780);
  const rot = (i * 47) % 360;
  const w = 12 + (i % 3) * 5;
  const h = 8 + ((i + 1) % 2) * 8;
  const col = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
  return `<div class="cf-piece" id="cf-${i}" style="left:${x}px;top:-30px;width:${w}px;height:${h}px;background:${col};transform:rotate(${rot}deg);"></div>`;
}).join("\n            ");

const slideHtml = timeline
  .map((s) => {
    const isChapter = !s.img;
    const isUpper = s.title === s.title.toUpperCase() && /[A-ZÀ-Ỹ]/.test(s.title);
    const titleClass = isChapter ? "title title-hero" : isUpper ? "title title-upper" : "title";
    const partClass = `part-badge part-${s.part}`;

    let visualHtml = "";
    if (s.img) {
      const imgCls =
        s.fx === "pulse" ? "content-img fx-pulse" :
        s.fx.startsWith("rot_in") ? `content-img fx-rot-${s.n}` :
        "content-img";
      let overlay = "";
      if (s.fx === "flow") {
        // Animated dashed arrows illustrating 1-way blood flow through valves
        overlay = `
          <svg class="flow-overlay" viewBox="0 0 780 480" preserveAspectRatio="xMidYMid meet">
            <path class="flow-path flow-blue" d="M 326 218 L 352 326" />
            <path class="flow-path flow-coral" d="M 436 184 L 456 296" />
            <circle class="flow-dot" cx="332" cy="240" r="8" fill="#4A90C2" />
            <circle class="flow-dot flow-dot-2" cx="440" cy="208" r="8" fill="#E85D75" />
          </svg>`;
      }
      if (s.fx === "bpm_a") {
        overlay = `<div class="bpm-chip" id="bpm-chip-a"><span class="bpm-heart">♥</span> <span id="bpm-num-a">150</span> <small>lần/phút</small></div>`;
      }
      if (s.fx === "bpm_b") {
        overlay = `<div class="bpm-chip bpm-chip-teal" id="bpm-chip-b"><span class="bpm-heart">♥</span> <span id="bpm-num-b">125</span> <small>lần/phút</small></div>`;
      }
      visualHtml = `
        <div class="visual-wrap">
          <img class="${imgCls}" id="img-${s.n}" src="assets/content/${s.img}" alt="${s.badge}" />
          ${overlay}
        </div>`;
    } else {
      // Clean editorial focus card when column "Hình ảnh chèn" is empty
      const decoIcon =
        s.n === 4 ? "01" : s.n === 10 ? "★" : s.n === 15 ? "?" : "04";
      visualHtml = `<div class="chapter-ring"><span>${decoIcon}</span></div>`;
    }

    const extraConfetti = s.fx === "confetti" ? `<div class="confetti-layer">${confettiHtml}</div>` : "";
    return `
          <div class="slide ${isChapter ? "slide-focus" : ""}" id="slide-${s.n}"${s.n === 1 ? ' style="opacity:1"' : ""}>
            ${extraConfetti}
            <div class="${partClass}">${s.badge}</div>
            <div class="${titleClass}">${s.title}</div>
            ${visualHtml}
            <div class="sub">${s.sub}</div>
          </div>`;
  })
  .join("\n");

const voAudioHtml = timeline
  .map(
    (t) =>
      `      <audio id="vo-${t.n}" class="clip" src="assets/vo/${t.key}.wav" volume="1.0" data-start="${t.start}" data-duration="${t.dur}" data-track-index="20"></audio>`,
  )
  .join("\n");

// SFX cues
const SFX_DUR = {
  heartbeat_soft: 2.05,
  whoosh_clean: 0.40,
  pop_ui: 0.14,
  tap_soft: 0.16,
  ding_gentle: 0.92,
};
const SFX_VOL = {
  heartbeat_soft: 0.48,
  whoosh_clean: 0.28,
  pop_ui: 0.30,
  tap_soft: 0.32,
  ding_gentle: 0.38,
};
const sfxAudioHtml = timeline
  .filter((t) => t.sfx && fs.existsSync(path.join(ROOT, "assets", "sfx", `${t.sfx}.mp3`)))
  .map((t, idx) => {
    const start = t.sfx === "heartbeat_soft" ? 0.05 : Math.max(0, Number((t.start - 0.05).toFixed(3)));
    const track = 25 + (idx % 4);
    return `      <audio id="sfx-${t.n}" class="clip" src="assets/sfx/${t.sfx}.mp3" volume="${SFX_VOL[t.sfx]}" data-start="${start}" data-duration="${SFX_DUR[t.sfx]}" data-track-index="${track}"></audio>`;
  })
  .join("\n");

const hasDuckedBgm = fs.existsSync(path.join(ROOT, "assets", "sfx", "bgm_lofi_ducked.mp3"));
const bgmFile = hasDuckedBgm ? "bgm_lofi_ducked.mp3" : "bgm_lofi_raw.mp3";
const bgmVol = hasDuckedBgm ? "1.0" : "0.14";
const bgmHtml = fs.existsSync(path.join(ROOT, "assets", "sfx", bgmFile))
  ? `      <audio id="bgm" class="clip" src="assets/sfx/${bgmFile}" volume="${bgmVol}" data-start="0" data-duration="${ROOT_DURATION}" data-track-index="21"></audio>`
  : "";

const avatarImgsHtml = existingPoses
  .map(
    (p, idx) =>
      `            <img id="pose-${p}" class="avatar-img" src="assets/host/${p}.png" alt="Cô giáo áo dài (${p})" style="opacity:${idx === 0 ? 1 : 0}" />`,
  )
  .join("\n");

const timelineDataJs = JSON.stringify(
  timeline.map((t) => ({
    n: t.n,
    part: t.part,
    start: t.start,
    dur: t.dur,
    end: t.end,
    pose: t.resolvedPose,
    fx: t.fx,
  })),
);

const html = `<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>Trái tim trẻ mầm non — Sinh lý học Giáo dục Mầm non</title>
    <script src="assets/gsap.min.js"></script>
    <style>
      /* Full un-subsetted local TTF fonts — 100% Vietnamese diacritics, zero external requests */
      @font-face { font-family: "Be Vietnam Pro"; font-weight: 400; font-style: normal; src: url("assets/fonts/BeVietnamPro-Regular.ttf") format("truetype"); }
      @font-face { font-family: "Be Vietnam Pro"; font-weight: 500; font-style: normal; src: url("assets/fonts/BeVietnamPro-Medium.ttf") format("truetype"); }
      @font-face { font-family: "Be Vietnam Pro"; font-weight: 600; font-style: normal; src: url("assets/fonts/BeVietnamPro-SemiBold.ttf") format("truetype"); }
      @font-face { font-family: "Be Vietnam Pro"; font-weight: 700; font-style: normal; src: url("assets/fonts/BeVietnamPro-Bold.ttf") format("truetype"); }
      @font-face { font-family: "Be Vietnam Pro"; font-weight: 800; font-style: normal; src: url("assets/fonts/BeVietnamPro-ExtraBold.ttf") format("truetype"); }
      @font-face { font-family: "Be Vietnam Pro"; font-weight: 900; font-style: normal; src: url("assets/fonts/BeVietnamPro-Black.ttf") format("truetype"); }
      @font-face { font-family: "JetBrains Mono"; font-weight: 700; font-style: normal; src: url("assets/fonts/JetBrainsMono-Bold.ttf") format("truetype"); }

      :root {
        --bg: #E4F4F0;
        --panel: #FFFFFF;
        --panel-edge: #7FC4B5;
        --ink: #1E2D2B;
        --muted: #506A66;
        --coral: #E85D75;
        --coral-soft: #FFF0F3;
        --teal: #1F7A6E;
        --teal-soft: #E5F5F1;
        --amber: #E89635;
      }

      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body {
        width: 1080px; height: 1920px; overflow: hidden;
        background: var(--bg);
        font-family: "Be Vietnam Pro", sans-serif;
        color: var(--ink);
        user-select: none;
        -webkit-font-smoothing: antialiased;
      }
      #root { position: relative; width: 1080px; height: 1920px; background: var(--bg); overflow: hidden; }
      .clip { position: absolute; inset: 0; }

      /* Soft organic background halos (deterministic) */
      #bg-orb-1 {
        position: absolute; top: -120px; left: -120px; width: 520px; height: 520px;
        border-radius: 50%; background: radial-gradient(circle, rgba(127, 196, 181, 0.35) 0%, transparent 70%);
      }
      #bg-orb-2 {
        position: absolute; bottom: 140px; right: -80px; width: 620px; height: 620px;
        border-radius: 50%; background: radial-gradient(circle, rgba(232, 93, 117, 0.14) 0%, transparent 70%);
      }
      #bg-orb-3 {
        position: absolute; bottom: 120px; left: 40px; width: 420px; height: 420px;
        border-radius: 50%; background: radial-gradient(circle, rgba(255, 255, 255, 0.65) 0%, transparent 70%);
      }

      /* Eyebrow brand tag — synced automatically from CHANNEL in auto-compare-video/.env */
      #eyebrow {
        position: absolute; top: 82px; left: 90px; width: 900px;
        text-align: center;
        font-family: "JetBrains Mono", monospace;
        font-weight: 700; font-size: 22px; letter-spacing: 0.18em;
        text-transform: uppercase; color: #3D736B;
        line-height: 1.35;
        opacity: 1;
      }

      /* Single centered white content frame (Video_1khung.md) */
      #main-box {
        position: absolute; top: 180px; left: 90px; width: 900px; height: 1000px;
        background: var(--panel);
        border: 3px solid var(--panel-edge);
        border-radius: 36px;
        box-shadow: 0 18px 46px rgba(31, 122, 110, 0.13);
        overflow: visible;
        opacity: 1;
      }

      .slide {
        position: absolute; inset: 0;
        padding: 46px 46px 44px;
        display: flex; flex-direction: column; align-items: center; justify-content: space-between;
        text-align: center;
        opacity: 0;
        pointer-events: none;
      }
      .slide-focus { justify-content: center; gap: 34px; }

      .part-badge {
        display: inline-flex; align-items: center; justify-content: center;
        padding: 10px 28px;
        border-radius: 999px;
        font-size: 22px; font-weight: 800; letter-spacing: 0.04em;
        line-height: 1.35;
        background: var(--teal-soft); color: var(--teal);
        border: 2px solid #A8DCD0;
      }
      .part-badge.part-0 { background: var(--coral-soft); color: #C23A54; border-color: #F4B9C5; }
      .part-badge.part-1 { background: #FFF2E3; color: #B86714; border-color: #F3CFA3; }
      .part-badge.part-2 { background: #E9F3FC; color: #26608F; border-color: #B6D4EE; }
      .part-badge.part-3 { background: var(--coral-soft); color: #C23A54; border-color: #F4B9C5; }
      .part-badge.part-4 { background: var(--teal-soft); color: var(--teal); border-color: #A8DCD0; }

      /* Anti-clipping rule: solid color + soft shadow, line-height >= 1.35, padding-top >= 18px, NO overflow:hidden */
      .title {
        font-family: "Be Vietnam Pro", sans-serif;
        font-weight: 900; font-size: 46px; line-height: 1.36;
        padding-top: 18px; margin-top: -10px;
        color: var(--ink);
        text-shadow: 0 2px 0 rgba(255, 255, 255, 0.9);
        max-width: 820px;
        text-wrap: balance;
      }
      .title-upper {
        color: var(--coral);
        font-size: 48px;
        line-height: 1.40;
        padding-top: 22px;
        text-shadow: 0 3px 14px rgba(232, 93, 117, 0.16);
      }
      .title-hero {
        color: var(--teal);
        font-size: 54px;
        line-height: 1.42;
        padding-top: 24px;
        text-shadow: 0 3px 16px rgba(31, 122, 110, 0.15);
      }

      .visual-wrap {
        position: relative;
        width: 780px; height: 480px;
        display: flex; align-items: center; justify-content: center;
      }
      .content-img {
        max-width: 780px; max-height: 480px;
        width: auto; height: auto;
        border-radius: 24px;
        object-fit: contain;
        box-shadow: 0 10px 26px rgba(31, 122, 110, 0.08);
      }

      .chapter-ring {
        width: 210px; height: 210px; border-radius: 50%;
        background: linear-gradient(145deg, #FFF0F3 0%, #E5F5F1 100%);
        border: 5px solid var(--panel-edge);
        display: flex; align-items: center; justify-content: center;
        font-size: 84px; font-weight: 900; color: var(--coral);
        box-shadow: 0 14px 30px rgba(31, 122, 110, 0.12);
      }

      .sub {
        font-weight: 700; font-size: 29px; line-height: 1.42;
        color: var(--muted);
        max-width: 820px;
        padding: 12px 18px 6px;
        border-radius: 20px;
        text-wrap: balance;
      }

      /* Animated valve flow SVG overlay (line 12) */
      .flow-overlay {
        position: absolute; inset: 0; width: 100%; height: 100%;
        pointer-events: none;
      }
      .flow-path {
        fill: none; stroke-width: 9; stroke-linecap: round;
        stroke-dasharray: 18 14;
      }
      .flow-blue { stroke: rgba(74, 144, 194, 0.85); }
      .flow-coral { stroke: rgba(232, 93, 117, 0.85); }

      /* Live animated BPM chip (lines 17-18) */
      .bpm-chip {
        position: absolute; bottom: -16px; right: 20px;
        background: var(--coral); color: #FFFFFF;
        padding: 10px 22px; border-radius: 999px;
        font-weight: 900; font-size: 30px; line-height: 1.25;
        box-shadow: 0 8px 20px rgba(232, 93, 117, 0.32);
        display: flex; align-items: baseline; gap: 8px;
      }
      .bpm-chip-teal { background: var(--teal); box-shadow: 0 8px 20px rgba(31, 122, 110, 0.32); }
      .bpm-chip small { font-size: 18px; font-weight: 700; opacity: 0.92; }

      /* Soft confetti layer (line 28) */
      .confetti-layer { position: absolute; inset: 0; pointer-events: none; overflow: hidden; border-radius: 36px; }
      .cf-piece { position: absolute; border-radius: 4px; opacity: 0; }

      /* Subtle 4-part progress bar on bottom-left, clear of teacher & safe zone */
      #progress-panel {
        position: absolute; left: 90px; top: 1236px; width: 410px;
        padding: 20px 24px;
        background: rgba(255, 255, 255, 0.78);
        border: 2px solid #A8DCD0;
        border-radius: 26px;
        opacity: 1;
      }
      #progress-title {
        font-size: 20px; font-weight: 800; color: var(--teal);
        margin-bottom: 12px; letter-spacing: 0.02em;
      }
      .progress-bars { display: flex; gap: 10px; }
      .p-seg {
        flex: 1; height: 12px; border-radius: 999px;
        background: #CBE6E0;
        transition: none;
      }
      .p-labels {
        display: flex; justify-content: space-between;
        margin-top: 10px; font-size: 16px; font-weight: 700; color: var(--muted);
      }

      /* Teacher avatar (áo dài trắng) — 100% OUTSIDE #main-box (top edge ~1290px vs box bottom 1180px) */
      #avatar-host {
        position: absolute; bottom: 48px; right: 56px;
        width: 490px; height: 582px;
        z-index: 10;
        opacity: 1;
        pointer-events: none;
      }
      #avatar-inner {
        position: relative; width: 100%; height: 100%;
        transform-origin: 50% 92%;
      }
      .avatar-img {
        position: absolute; inset: 0; width: 100%; height: 100%;
        object-fit: contain; object-position: bottom center;
        filter: drop-shadow(0 12px 22px rgba(31, 122, 110, 0.16));
      }

      #fade-out-layer {
        position: absolute; inset: 0; background: #E4F4F0;
        opacity: 0; z-index: 900; pointer-events: none;
      }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-width="1080" data-height="1920" data-duration="${ROOT_DURATION}">
      <section id="scene" class="clip" data-start="0" data-duration="${ROOT_DURATION}" data-track-index="1">
        <div id="bg-orb-1"></div>
        <div id="bg-orb-2"></div>
        <div id="bg-orb-3"></div>
        <div id="eyebrow">${CHANNEL}</div>

        <div id="main-box">
${slideHtml}
        </div>

        <div id="progress-panel">
          <div id="progress-title">Hành trình khám phá</div>
          <div class="progress-bars">
            <div class="p-seg" id="pseg-1"></div>
            <div class="p-seg" id="pseg-2"></div>
            <div class="p-seg" id="pseg-3"></div>
            <div class="p-seg" id="pseg-4"></div>
          </div>
          <div class="p-labels">
            <span>Hình thể</span><span>Cơ tim</span><span>Nhịp</span><span>Chăm sóc</span>
          </div>
        </div>

        <div id="avatar-host">
          <div id="avatar-inner">
${avatarImgsHtml}
          </div>
        </div>

        <div id="fade-out-layer"></div>
      </section>

${voAudioHtml}
${bgmHtml}
${sfxAudioHtml}
    </div>

    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      const DATA = ${timelineDataJs};
      const POSES = ${JSON.stringify(existingPoses)};
      const ROOT_DURATION = ${ROOT_DURATION};

      // Initial deterministic state — show frame 0 cleanly (rich thumbnail right at t=0s!)
      tl.set("#eyebrow", { opacity: 1, y: 0 }, 0);
      tl.set("#main-box", { opacity: 1, y: 0, scale: 1 }, 0);
      tl.set("#progress-panel", { opacity: 1, y: 0 }, 0);
      tl.set("#avatar-host", { opacity: 1, y: 0 }, 0);
      tl.set(".slide", { opacity: 0, y: 18 }, 0);
      tl.set("#slide-1", { opacity: 1, y: 0 }, 0);
      POSES.forEach((p, idx) => tl.set("#pose-" + p, { opacity: idx === 0 ? 1 : 0 }, 0));

      // Gentle entrance pop on frame 1 elements
      tl.fromTo("#main-box", { scale: 0.985 }, { scale: 1, duration: 0.45, ease: "power3.out" }, 0);
      tl.fromTo("#avatar-host", { y: 24 }, { y: 0, duration: 0.55, ease: "power3.out" }, 0);

      let currentPose = POSES[0];
      function switchPose(targetPose, at) {
        if (!POSES.includes(targetPose) || targetPose === currentPose) return;
        tl.to("#pose-" + currentPose, { opacity: 0, duration: 0.16, ease: "power1.out" }, at);
        tl.to("#pose-" + targetPose, { opacity: 1, duration: 0.18, ease: "power1.inOut" }, at);
        // Subtle gentle bounce on pose transition
        tl.fromTo("#avatar-inner", { y: 4, scale: 0.99 }, { y: 0, scale: 1, duration: 0.28, ease: "power2.out" }, at);
        currentPose = targetPose;
      }

      function idleBob(startAt, endAt, isNod) {
        const span = Math.max(0.5, endAt - startAt);
        if (isNod) {
          const reps = Math.max(1, Math.min(3, Math.floor(span / 1.4)));
          tl.to("#avatar-inner", { rotation: -2.2, y: -6, duration: 0.32, yoyo: true, repeat: reps * 2 - 1, ease: "sine.inOut" }, startAt + 0.15);
          tl.set("#avatar-inner", { rotation: 0, y: 0 }, endAt);
        } else {
          const reps = Math.max(1, Math.floor(span / 0.95));
          tl.to("#avatar-inner", { y: -7, duration: 0.475, yoyo: true, repeat: reps * 2 - 1, ease: "sine.inOut" }, startAt);
          tl.set("#avatar-inner", { y: 0 }, endAt);
        }
      }

      function updateProgress(part, at) {
        for (let i = 1; i <= 4; i++) {
          const color = i < part ? "#1F7A6E" : i === part ? "#E85D75" : "#CBE6E0";
          tl.to("#pseg-" + i, { backgroundColor: color, duration: 0.35, ease: "power2.out" }, at);
        }
      }

      DATA.forEach((item, idx) => {
        const isLast = idx === DATA.length - 1;
        const slideSel = "#slide-" + item.n;
        const inAt = item.start;
        // Finish fade-out cleanly BEFORE the next slide enters (zero double-exposure overlap!)
        const outAt = isLast ? null : item.end + 0.05;

        // Slide entrance (special gentle rotation crossfade for lines 7 -> 8 -> 9)
        if (idx === 0) {
          tl.set(slideSel, { opacity: 1, y: 0 }, 0);
        } else if (item.fx === "rot_in_a") {
          tl.fromTo(slideSel, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.34, ease: "power3.out" }, inAt);
          tl.fromTo("#img-7", { rotation: -4, scale: 0.96 }, { rotation: 0, scale: 1, duration: 0.6, ease: "power2.out" }, inAt);
        } else if (item.fx === "rot_in_b") {
          tl.fromTo(slideSel, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.34, ease: "power2.out" }, inAt);
          tl.fromTo("#img-8", { rotation: -12, scale: 0.96 }, { rotation: 0, scale: 1, duration: 0.65, ease: "power2.out" }, inAt);
        } else if (item.fx === "rot_in_c") {
          tl.fromTo(slideSel, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.34, ease: "power2.out" }, inAt);
          tl.fromTo("#img-9", { rotation: -10, scale: 0.96 }, { rotation: 0, scale: 1, duration: 0.65, ease: "power2.out" }, inAt);
        } else {
          tl.fromTo(slideSel, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.32, ease: "power3.out" }, inAt);
        }

        if (outAt !== null) {
          tl.to(slideSel, { opacity: 0, y: -12, duration: 0.18, ease: "power2.in" }, outAt);
        }

        // Teacher pose & idle motion
        switchPose(item.pose, Math.max(0, inAt - 0.08));
        idleBob(inAt, item.end, item.pose === "teacher_nod");

        // Progress indicator
        updateProgress(item.part, inAt);

        // Special effects from plan.md
        if (item.fx === "pulse") {
          const reps = Math.max(2, Math.floor(item.dur / 0.62));
          tl.fromTo(
            "#img-" + item.n,
            { scale: 1.0 },
            { scale: 1.06, duration: 0.28, yoyo: true, repeat: reps * 2 - 1, ease: "sine.inOut" },
            inAt + 0.1,
          );
        } else if (item.fx === "pop") {
          tl.fromTo("#img-" + item.n, { scale: 0.88, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.48, ease: "back.out(1.4)" }, inAt + 0.08);
        } else if (item.fx === "flow") {
          const reps = Math.max(2, Math.floor(item.dur / 1.1));
          tl.fromTo(
            slideSel + " .flow-path",
            { strokeDashoffset: 64 },
            { strokeDashoffset: 0, duration: 0.95, repeat: reps, ease: "none" },
            inAt + 0.1,
          );
          tl.fromTo(
            slideSel + " .flow-dot",
            { opacity: 0 },
            { opacity: 0.95, duration: 0.55, yoyo: true, repeat: reps * 2 - 1, ease: "sine.inOut" },
            inAt + 0.1,
          );
        } else if (item.fx === "bpm_a") {
          const counter = { v: 150 };
          const el = document.getElementById("bpm-num-a");
          tl.to(counter, {
            v: 125,
            duration: Math.max(1.8, item.dur - 1.2),
            ease: "power1.inOut",
            onUpdate: () => { if (el) el.textContent = Math.round(counter.v); },
          }, inAt + 0.8);
        } else if (item.fx === "bpm_b") {
          const counter = { v: 125 };
          const el = document.getElementById("bpm-num-b");
          tl.to(counter, {
            v: 98,
            duration: Math.max(1.8, item.dur - 1.0),
            ease: "power1.inOut",
            onUpdate: () => { if (el) el.textContent = Math.round(counter.v); },
          }, inAt + 0.6);
        } else if (item.fx === "confetti") {
          for (let c = 0; c < 28; c++) {
            const delay = (c % 7) * 0.18;
            const driftX = ((c % 5) - 2) * 32;
            const fallY = 780 + (c % 4) * 90;
            const spin = (c % 2 === 0 ? 1 : -1) * (180 + (c % 3) * 120);
            tl.fromTo(
              "#cf-" + c,
              { y: 0, x: 0, opacity: 0.95, rotation: 0 },
              { y: fallY, x: driftX, opacity: 0, rotation: spin, duration: 2.8 + (c % 3) * 0.5, ease: "power1.in" },
              inAt + 0.15 + delay,
            );
          }
        }
      });

      // Gentle fade-out at end of video (last 1.0s)
      tl.to("#fade-out-layer", { opacity: 1, duration: 0.9, ease: "power1.inOut" }, ROOT_DURATION - 0.95);

      // Subtle breathing ambient background orbs (deterministic)
      const orbReps = Math.max(2, Math.floor(ROOT_DURATION / 6));
      tl.to("#bg-orb-1", { scale: 1.08, x: 24, duration: 3.0, yoyo: true, repeat: orbReps, ease: "sine.inOut" }, 0);
      tl.to("#bg-orb-2", { scale: 1.1, y: -20, duration: 3.4, yoyo: true, repeat: orbReps, ease: "sine.inOut" }, 0.4);

      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;

fs.writeFileSync(path.join(ROOT, "index.html"), html, "utf8");
console.log(`[OK] Built index.html | ${timeline.length} slides | ROOT_DURATION=${ROOT_DURATION}s | CHANNEL="${CHANNEL}"`);
