import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const VO = {
  1: { start: 0.55 },
  2: { start: 6.01 },
  3: { start: 10.11 },
  4: { start: 14.16 },
  5: { start: 18.83 },
  6: { start: 24.41 },
  7: { start: 29.03 },
  8: { start: 35.86 },
  9: { start: 42.67 },
  10: { start: 49.36 },
  11: { start: 52.78 },
  12: { start: 56.78 },
};

const ffmpeg = path.join(ROOT, "node_modules", "@ffmpeg-installer", "win32-x64", "ffmpeg.exe");

// Find latest render mp4
const rendersDir = path.join(ROOT, "renders");
const mp4Files = fs.readdirSync(rendersDir).filter(f => f.endsWith(".mp4") && !f.includes("will-vs-going-to.mp4"));
if (mp4Files.length === 0) {
  console.error("No mp4 files found in renders/");
  process.exit(1);
}
mp4Files.sort((a, b) => fs.statSync(path.join(rendersDir, b)).mtimeMs - fs.statSync(path.join(rendersDir, a)).mtimeMs);
const latestVideo = path.join(rendersDir, mp4Files[0]);
const finalOutput = path.join(rendersDir, "will-vs-going-to.mp4");

console.log(`Video source: ${latestVideo}`);
console.log(`Target: ${finalOutput}`);

const inputs = ["-y", "-i", latestVideo];
const filterParts = [];
const mixInputs = [];

for (let i = 1; i <= 12; i++) {
  const audioPath = path.join(ROOT, "assets", "vo", `line-${i}.mp3`);
  inputs.push("-i", audioPath);
  const delayMs = Math.round(VO[i].start * 1000);
  filterParts.push(`[${i}:a]adelay=${delayMs}|${delayMs}[a${i}]`);
  mixInputs.push(`[a${i}]`);
}

const filterGraph = `${filterParts.join(";")};${mixInputs.join("")}amix=inputs=12:dropout_transition=99999,volume=12[aout]`;

const args = [
  ...inputs,
  "-filter_complex", filterGraph,
  "-map", "0:v",
  "-map", "[aout]",
  "-c:v", "copy",
  "-c:a", "aac",
  "-b:a", "192k",
  finalOutput
];

console.log("Running ffmpeg audio muxing...");
const res = spawnSync(ffmpeg, args, { encoding: "utf8" });
if (res.status !== 0) {
  console.error("FFmpeg error:", res.stderr || res.stdout);
  process.exit(1);
}

console.log("Successfully muxed audio into:", finalOutput);
