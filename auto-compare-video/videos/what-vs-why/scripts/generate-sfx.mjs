// Synthesize BGM + SFX for "what-vs-why" — deterministic, royalty-free.
// Writes 16-bit PCM WAVs, then encodes to MP3 via ffmpeg.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "assets", "sfx");
fs.mkdirSync(OUT_DIR, { recursive: true });

const SR = 44100;

function ffmpegBin() {
  for (const bin of ["ffmpeg", "C:\\ffmpeg\\bin\\ffmpeg.exe"]) {
    const res = spawnSync(bin, ["-version"], { encoding: "utf8" });
    if (res.status === 0) return bin;
  }
  throw new Error("ffmpeg not found");
}

function writeWav(filePath, samples) {
  const n = samples.length;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    let s = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filePath, buf);
}

function encodeMp3(wavPath, mp3Path) {
  const res = spawnSync(
    ffmpegBin(),
    ["-y", "-i", wavPath, "-codec:a", "libmp3lame", "-q:a", "4", mp3Path],
    { encoding: "utf8" },
  );
  if (res.status !== 0) throw new Error(`ffmpeg encode failed: ${res.stderr}`);
  fs.unlinkSync(wavPath);
}

const sec = (t) => Math.round(t * SR);

// ---------------------------------------------------------------- voices
function note(freq, dur, { decay = 6, gain = 0.5, harm = 0.25, attack = 0.004 } = {}) {
  const out = new Float32Array(sec(dur));
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const env = Math.min(1, t / attack) * Math.exp(-decay * t);
    const s =
      Math.sin(2 * Math.PI * freq * t) +
      harm * Math.sin(2 * Math.PI * freq * 2 * t) +
      harm * 0.5 * Math.sin(2 * Math.PI * freq * 3 * t);
    out[i] = gain * env * s;
  }
  return out;
}

function mixInto(dest, src, atSec, gain = 1) {
  const off = sec(atSec);
  for (let i = 0; i < src.length; i++) {
    const j = off + i;
    if (j >= 0 && j < dest.length) dest[j] += src[i] * gain;
  }
}

const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

// ---------------------------------------------------------------- bgm_light
// Cheerful light loop: C - G - Am - F, plucky arpeggio + soft bass + kick.
function buildBgm(durationSec = 16) {
  const out = new Float32Array(sec(durationSec));
  const barLen = 2.0; // 4 bars = 8s, repeats to fill duration
  const chords = [
    [60, 64, 67], // C
    [55, 59, 62], // G
    [57, 60, 64], // Am
    [53, 57, 60], // F
  ];
  const arp = [0, 1, 2, 1];
  const bars = Math.ceil(durationSec / barLen);
  for (let b = 0; b < bars; b++) {
    const chord = chords[b % chords.length];
    const t0 = b * barLen;
    if (t0 >= durationSec) break;
    // bass on beat 1 and 3
    mixInto(out, note(midi(chord[0] - 12), 0.9, { decay: 4, gain: 0.16 }), t0, 1);
    mixInto(out, note(midi(chord[0] - 12), 0.9, { decay: 4, gain: 0.12 }), t0 + 1, 1);
    // plucky arpeggio, 8 eighth-notes
    for (let e = 0; e < 8; e++) {
      const t = t0 + e * (barLen / 8);
      if (t >= durationSec) break;
      const m = chord[arp[e % arp.length]] + (e >= 4 ? 12 : 0);
      mixInto(out, note(midi(m), 0.42, { decay: 7, gain: 0.11, harm: 0.2 }), t, 1);
    }
    // soft kick on 1 and 3
    for (const k of [0, 1]) {
      const t = t0 + k;
      if (t >= durationSec) break;
      const kick = new Float32Array(sec(0.18));
      for (let i = 0; i < kick.length; i++) {
        const tt = i / SR;
        kick[i] = 0.5 * Math.sin(2 * Math.PI * (120 - 60 * (tt / 0.18)) * tt) * Math.exp(-22 * tt);
      }
      mixInto(out, kick, t, 0.6);
    }
  }
  // gentle fade at very end of the loop bed
  const fade = sec(0.05);
  for (let i = 0; i < fade; i++) out[i] *= i / fade;
  const n = out.length;
  for (let i = 0; i < fade; i++) out[n - 1 - i] *= i / fade;
  return out;
}

// ---------------------------------------------------------------- whoosh
function buildWhoosh(dur = 0.4) {
  const out = new Float32Array(sec(dur));
  let lp = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const p = t / dur;
    const noise = Math.random() * 2 - 1;
    // sweeping low-pass: opens up then closes (band-ish whoosh)
    const cutoff = 0.04 + 0.5 * Math.sin(Math.PI * p);
    lp += cutoff * (noise - lp);
    const env = Math.sin(Math.PI * p) ** 1.4;
    out[i] = 0.55 * env * lp;
  }
  return out;
}

// ---------------------------------------------------------------- pop
function buildPop(dur = 0.14) {
  const out = new Float32Array(sec(dur));
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const f = 340 + 620 * Math.exp(-26 * t);
    out[i] = 0.7 * Math.sin(2 * Math.PI * f * t) * Math.exp(-24 * t);
  }
  // tiny click attack for a "pop"
  for (let i = 0; i < sec(0.004); i++) out[i] += 0.5 * (Math.random() * 2 - 1);
  return out;
}

// ---------------------------------------------------------------- record scratch
// Vinyl scratch: repeated pitched noise bursts with wobble + hiss tail.
function buildScratch(dur = 0.55) {
  const out = new Float32Array(sec(dur));
  let lp = 0;
  const bursts = 5;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const p = t / dur;
    const wobble = 0.5 + 0.5 * Math.sin(2 * Math.PI * 6 * t);
    const burstEnv = Math.pow(Math.abs(Math.sin(2 * Math.PI * bursts * p)), 1.6);
    const noise = Math.random() * 2 - 1;
    const cutoff = 0.15 + 0.35 * wobble;
    lp += cutoff * (noise - lp);
    const tail = Math.exp(-3 * p);
    out[i] = 0.5 * (0.7 * burstEnv + 0.3) * lp * tail;
  }
  // end with a short dead stop (no long silence tail)
  const cut = sec(0.03);
  for (let i = 0; i < cut; i++) out[out.length - 1 - i] *= i / cut;
  return out;
}

const jobs = [
  ["bgm_light", () => buildBgm(16)],
  ["whoosh", () => buildWhoosh(0.4)],
  ["pop", () => buildPop(0.14)],
  ["record_scratch", () => buildScratch(0.55)],
];

for (const [name, build] of jobs) {
  const wav = path.join(OUT_DIR, `${name}.wav`);
  const mp3 = path.join(OUT_DIR, `${name}.mp3`);
  writeWav(wav, build());
  encodeMp3(wav, mp3);
  console.log(`Wrote ${path.relative(ROOT, mp3)}`);
}
console.log("Xong! SFX + BGM đã ghi vào assets/sfx/");
