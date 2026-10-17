// Voiceover generation for "lop-vs-nhu"
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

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
const TTS_PROVIDER = (ENV.TTS_PROVIDER || "edge").toLowerCase();
const EDGE_VOICE = ENV.EDGE_VOICE || "vi-VN-HoaiMyNeural";
const DEFAULT_RATE = "+0%";

console.log(`TTS provider: ${TTS_PROVIDER}`);
console.log(`Voice: ${EDGE_VOICE}`);

const LINES = [
  { id: "line-1", text: "Đây là Lốp." },
  { id: "line-2", text: "Đây là Như." },
  { id: "line-3", text: "Điểm khác nhau là gì?" },
  { id: "line-4", text: "Lốp thì tròn, màu đen, làm bằng cao su, có gai để bám đường, gắn vào bánh xe." },
  { id: "line-5", text: "Lốp dùng để chịu tải, giảm xóc, giúp xe chạy êm và bám đường tốt hơn." },
  { id: "line-6", text: "Lốp là một phần không thể thiếu của bất kỳ loại xe nào." },
  { id: "line-7", text: "Còn đây là Như, bạn ấy là...", rate: "-15%" },
  { id: "line-8", isSilence: true, duration: 1.0 },
  { id: "line-9", text: "LỐP.", rate: "-25%", pitch: "-20Hz" },
];

function generateEdgeSpeech(text, outPath, options = {}) {
  const edgeTtsBin = path.join(REPO_ROOT, ".venv", "Scripts", "edge-tts.exe");
  const rate = options.rate || DEFAULT_RATE;
  const args = [
    "--voice",
    EDGE_VOICE,
    `--rate=${rate}`,
  ];
  if (options.pitch) {
    args.push(`--pitch=${options.pitch}`);
  }
  args.push("--text", text, "--write-media", outPath);

  const res = spawnSync(edgeTtsBin, args, { encoding: "utf8" });
  if (res.status !== 0) {
    throw new Error(`edge-tts failed: ${res.stderr || res.stdout}`);
  }
}

function generateSilentAudio(outPath, durationSec) {
  const res = spawnSync("ffmpeg", [
    "-y",
    "-f", "lavfi",
    "-i", "anullsrc=r=24000:cl=mono",
    "-t", durationSec.toString(),
    "-q:a", "9",
    "-acodec", "libmp3lame",
    outPath,
  ], { encoding: "utf8" });
  if (res.status !== 0) {
    throw new Error(`ffmpeg silence creation failed: ${res.stderr || res.stdout}`);
  }
}

function getDuration(filePath) {
  const candidates = [
    "ffprobe",
    "ffmpeg",
    "C:\\Users\\Dai Thang\\.antigravity-ide\\extensions\\kilocode.kilo-code-7.8.8-win32-x64\\bin\\ffmpeg.exe",
  ];
  for (const bin of candidates) {
    try {
      const isProbe = bin.includes("ffprobe");
      const args = isProbe
        ? [
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            filePath,
          ]
        : ["-i", filePath];
      const res = spawnSync(bin, args, { encoding: "utf8" });
      if (isProbe && res.stdout) {
        const val = parseFloat(res.stdout.trim());
        if (!isNaN(val) && val > 0) return val;
      }
      const m = (res.stderr || "").match(/Duration: (\d+):(\d+):(\d+\.\d+)/);
      if (m) {
        return (
          parseInt(m[1], 10) * 3600 +
          parseInt(m[2], 10) * 60 +
          parseFloat(m[3])
        );
      }
    } catch {}
  }
  throw new Error(`Could not determine duration for ${filePath}`);
}

async function main() {
  const outDir = path.join(ROOT, "assets", "vo");
  fs.mkdirSync(outDir, { recursive: true });
  const durations = {};

  for (const line of LINES) {
    const outPath = path.join(outDir, `${line.id}.mp3`);
    if (line.isSilence) {
      process.stdout.write(`Generating ${line.id}: [IM LẶNG 1 GIÂY] ... `);
      generateSilentAudio(outPath, line.duration);
    } else {
      process.stdout.write(`Generating ${line.id}: "${line.text}" ... `);
      generateEdgeSpeech(line.text, outPath, {
        rate: line.rate,
        pitch: line.pitch,
      });
    }

    const dur = getDuration(outPath);
    durations[line.id] = dur;
    console.log(`${dur.toFixed(2)}s`);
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
