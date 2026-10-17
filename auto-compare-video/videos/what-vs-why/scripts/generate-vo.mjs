// Voiceover generation for "what-vs-why" (bait video, hard-cut ending).
// Supports three providers via TTS_PROVIDER in the repo-root .env:
//   "edge"   — Microsoft Edge TTS (free, no API key), via the shared .venv edge-tts CLI
//   "vieneu" — VieNeu TTS API (CIT Voice Studio), local inference
//   "vbee"   — Vbee TTS API, requires VBEE_APP_ID + VBEE_ACCESS_TOKEN
// Generates one mp3 per caption line into assets/vo/ and writes
// assets/vo/durations.json so index.html timing can be retimed to real audio length.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(ROOT, "..", "..");

function loadEnv() {
  const envPath = path.join(REPO_ROOT, ".env");
  if (!fs.existsSync(envPath)) return {};
  const raw = fs.readFileSync(envPath, "utf8");
  const env = {};
  for (const line of raw.split("\n")) {
    const m = line.trim().match(/^([A-Z_]+)=(.*)$/);
    if (m) env[m[1]] = m[2].trim();
  }
  return env;
}

const ENV = loadEnv();
const TTS_PROVIDER = (ENV.TTS_PROVIDER || "edge").toLowerCase();

// --- VieNeu TTS config (only required when TTS_PROVIDER=vieneu) ---
const VIENEU_API_URL = (ENV.VIENEU_API_URL || "http://127.0.0.1:8001").replace(/\/+$/, "");
const VIENEU_VOICE = ENV.VIENEU_VOICE || "Minh Đức";
const VIENEU_SPEED = parseFloat(ENV.VIENEU_SPEED) || 1.0;

// --- Vbee config (only required when TTS_PROVIDER=vbee) ---
const VBEE_APP_ID = ENV.VBEE_APP_ID;
const VBEE_ACCESS_TOKEN = ENV.VBEE_ACCESS_TOKEN;
const VOICE_CODE = ENV.VBEE_VOICE_CODE || "n_hanoi_male_protrainer_education_vc";

// --- Edge TTS config (only required when TTS_PROVIDER=edge) ---
const EDGE_VOICE = ENV.EDGE_VOICE || "vi-VN-NamMinhNeural";

// Nhịp "vừa": đọc chậm hơn một chút (1.0 = tốc độ gốc).
const SPEED_RATE = 0.9;

if (TTS_PROVIDER === "vbee" && (!VBEE_APP_ID || !VBEE_ACCESS_TOKEN)) {
  throw new Error(
    "TTS_PROVIDER=vbee nhưng thiếu VBEE_APP_ID / VBEE_ACCESS_TOKEN trong .env.\n" +
      "Điền credentials Vbee, hoặc đổi TTS_PROVIDER=vieneu / edge.",
  );
}

console.log(`TTS provider: ${TTS_PROVIDER}`);
console.log(`Voice: ${TTS_PROVIDER === "edge" ? EDGE_VOICE : VOICE_CODE}`);

// 5 dòng — kết thúc cắt ngang ở dòng 5.
// `speed` ghi đè SPEED_RATE cho từng dòng; `tailKeep: 0` = kết thúc "cụt" (cú cắt ngang).
const LINES = [
  { id: "line-1", text: "Đây là What." },
  { id: "line-2", text: "Đây là Why." },
  {
    id: "line-3",
    text: "What là cái gì. Ví dụ: Đây là một chiếc điện thoại.",
  },
  { id: "line-4", text: "Còn đây là Why." },
  // Dòng 5: giọng kéo dài "tại..." (đọc chậm hơn) rồi bị cắt cụt.
  { id: "line-5", text: "Why có nghĩa là tại...", speed: 0.8, tailKeep: 0 },
];

function ffmpegPath() {
  for (const bin of ["ffmpeg", "C:\\ffmpeg\\bin\\ffmpeg.exe"]) {
    const res = spawnSync(bin, ["-version"], { encoding: "utf8" });
    if (res.status === 0) return bin;
  }
  throw new Error("ffmpeg not found");
}

function speedRateToEdgeRate(rate) {
  const pct = Math.round((rate - 1) * 100);
  return pct >= 0 ? `+${pct}%` : `${pct}%`;
}

// ============================================================
// Edge TTS — shared .venv edge-tts CLI (no npm dependency needed)
// ============================================================

function generateEdgeSpeech(text, outPath, options = {}) {
  const edgeTtsBin = path.join(REPO_ROOT, ".venv", "Scripts", "edge-tts.exe");
  const rate = speedRateToEdgeRate(options.speed ?? SPEED_RATE);
  const args = ["--voice", EDGE_VOICE, `--rate=${rate}`];
  if (options.pitch) args.push(`--pitch=${options.pitch}`);
  args.push("--text", text, "--write-media", outPath);

  const res = spawnSync(edgeTtsBin, args, { encoding: "utf8" });
  if (res.status !== 0) {
    throw new Error(`edge-tts failed: ${res.stderr || res.stdout}`);
  }
}

// ============================================================
// VieNeu TTS — REST API (CIT Voice Studio / VieNeu-TTS)
// ============================================================

async function generateVieNeuSpeech(text, outPath) {
  const url = `${VIENEU_API_URL}/api/tts/generate`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      voice_id: VIENEU_VOICE || undefined,
      speed: VIENEU_SPEED,
      format: "mp3",
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`VieNeu TTS HTTP ${res.status}: ${res.statusText} ${errText}`);
  }
  fs.writeFileSync(outPath, Buffer.from(await res.arrayBuffer()));
}

// ============================================================
// Vbee TTS — REST API
// ============================================================

async function generateVbeeSpeech(text) {
  const res = await fetch("https://vbee.vn/api/v1/tts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${VBEE_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      app_id: VBEE_APP_ID,
      input_text: text,
      voice_code: VOICE_CODE,
      audio_type: "mp3",
      speed_rate: SPEED_RATE,
      callback_url: "https://example.com/callback",
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  const data = await res.json();
  if (data.status !== 1) {
    throw new Error(`Vbee error: ${data.error_message || data.error_code}`);
  }
  if (data.result?.audio_link) return data.result.audio_link;
  const requestId = data.result?.request_id;
  if (!requestId) throw new Error("No request_id returned");
  return pollForAudio(requestId);
}

async function pollForAudio(requestId) {
  const url = `https://vbee.vn/api/v1/tts/${requestId}`;
  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 2000));
    const res = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${VBEE_ACCESS_TOKEN}`,
      },
    });
    if (!res.ok) continue;
    const data = await res.json();
    if (data.status === 1) {
      if (data.result?.status === "SUCCESS" && data.result?.audio_link) {
        return data.result.audio_link;
      }
      if (data.result?.status === "FAILURE") {
        throw new Error("Vbee processing failed");
      }
    }
  }
  throw new Error("Timeout waiting for Vbee audio");
}

async function downloadAudio(url, outPath) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed: ${res.statusText}`);
  fs.writeFileSync(outPath, Buffer.from(await res.arrayBuffer()));
}

// ============================================================
// Shared
// ============================================================

// Cắt khoảng lặng thừa để nhịp video gọn:
//  - bỏ lặng đầu (giữ `headKeep`)
//  - nén mọi khoảng lặng nội bộ dài hơn `internalThreshold` xuống còn `internalKeep`
//  - bỏ lặng đuôi (giữ `tailKeep`; 0 = kết thúc "cụt" cho cú cắt ngang của dòng 5)
// Lưu ý: Edge TTS để lại hơi thở nền rất nhỏ (khoảng -40dB) trong các khoảng nghỉ dài,
// nên ngưỡng nén nội bộ phải là -40dB (ngưỡng -45dB sẽ bỏ sót).
function tightenSilence(filePath, options = {}) {
  const ff = ffmpegPath();
  const headKeep = options.headKeep ?? 0.05;
  const tailKeep = options.tailKeep ?? 0.3;
  const internalThreshold = options.internalThreshold ?? 0.3;
  const internalKeep = Math.min(options.internalKeep ?? 0.25, internalThreshold);

  const filter = [
    `silenceremove=start_periods=1:start_duration=0:start_threshold=-45dB:start_silence=${headKeep}`,
    `silenceremove=stop_periods=-1:stop_duration=${internalThreshold}:stop_threshold=-40dB:stop_silence=${internalKeep}`,
    "areverse",
    `silenceremove=start_periods=1:start_duration=0:start_threshold=-45dB:start_silence=${tailKeep}`,
    "areverse",
  ].join(",");

  const tmp = filePath.replace(/\.mp3$/, ".tight.mp3");
  const res = spawnSync(ff, ["-y", "-i", filePath, "-af", filter, tmp], {
    encoding: "utf8",
  });
  if (res.status !== 0) {
    throw new Error(`ffmpeg tighten failed: ${res.stderr}`);
  }
  fs.renameSync(tmp, filePath);
}

function getDuration(filePath) {
  for (const bin of ["ffprobe", "C:\\ffmpeg\\bin\\ffprobe.exe"]) {
    const res = spawnSync(
      bin,
      [
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        filePath,
      ],
      { encoding: "utf8" },
    );
    if (!res.error && res.stdout) {
      const val = parseFloat(res.stdout.trim());
      if (!isNaN(val) && val > 0) return val;
    }
  }
  throw new Error(`Could not determine duration for ${filePath}`);
}

async function main() {
  const outDir = path.join(ROOT, "assets", "vo");
  fs.mkdirSync(outDir, { recursive: true });
  const durations = {};

  if (TTS_PROVIDER === "vieneu") {
    try {
      const health = await fetch(`${VIENEU_API_URL}/health`, {
        signal: AbortSignal.timeout(3000),
      });
      if (!health.ok) console.warn(`[VieNeu] Cảnh báo: HTTP ${health.status}`);
    } catch {
      throw new Error(
        `TTS_PROVIDER=vieneu nhưng không kết nối được tới ${VIENEU_API_URL}.\n` +
          "Hãy đảm bảo server VieNeu TTS (CIT Voice Studio) đang chạy tại địa chỉ này.",
      );
    }
  }

  console.log(`Generating ${LINES.length} voiceover lines...`);
  for (const line of LINES) {
    const outPath = path.join(outDir, `${line.id}.mp3`);
    process.stdout.write(`Generating ${line.id}: "${line.text.slice(0, 40)}" ... `);

    if (TTS_PROVIDER === "edge") {
      generateEdgeSpeech(line.text, outPath, {
        speed: line.speed,
        pitch: line.pitch,
      });
    } else if (TTS_PROVIDER === "vieneu") {
      await generateVieNeuSpeech(line.text, outPath);
    } else {
      await downloadAudio(await generateVbeeSpeech(line.text), outPath);
    }

    tightenSilence(outPath, { tailKeep: line.tailKeep });
    const dur = getDuration(outPath);
    durations[line.id] = Math.round(dur * 1000) / 1000;
    console.log(`${durations[line.id].toFixed(2)}s`);
  }

  fs.writeFileSync(
    path.join(outDir, "durations.json"),
    JSON.stringify(durations, null, 2),
  );
  console.log("Xong! Durations đã ghi vào assets/vo/durations.json");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
