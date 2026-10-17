// Voiceover generation for "di-lac-vs-di-nham-duong"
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
// Ghi chú kỹ thuật: Giọng Nam vi-VN-NamMinhNeural
const EDGE_VOICE = "vi-VN-NamMinhNeural";
const DEFAULT_RATE = "+0%";

console.log(`TTS provider: ${TTS_PROVIDER}`);
console.log(`Voice: ${EDGE_VOICE}`);

const LINES = [
  { id: "line-1", text: "Đây là đi lạc." },
  { id: "line-2", text: "Đây là đi nhầm đường." },
  { id: "line-3", text: "Điểm khác nhau là gì?" },
  { id: "line-4", text: "Đi lạc là...", rate: "-10%" },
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
    process.stdout.write(`Generating ${line.id}: "${line.text}" ... `);
    generateEdgeSpeech(line.text, outPath, {
      rate: line.rate,
      pitch: line.pitch,
    });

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
