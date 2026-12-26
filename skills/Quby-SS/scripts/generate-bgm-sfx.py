# -*- coding: utf-8 -*-
"""Synthesize a fresh, warm, gentle Lo-fi Acoustic BGM (~95 BPM, stereo 48kHz)
specifically for the preschool heart physiology video, plus missing SFX cues:
  - heartbeat_soft.mp3 (double thump-thump)
  - tap_soft.mp3 (warm wooden/kalimba soft tap)
  - ding_gentle.mp3 (soft educational chime)
If assets/vo/durations.json & timing map exist, also builds bgm_ducked.mp3
with smooth sidechain-style auto-ducking around every spoken line and 4s fade-out.
"""
import json
import os
import subprocess
import sys
import numpy as np
import soundfile as sf

sys.stdout.reconfigure(encoding="utf-8")

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
VIDEO_ROOT = os.path.dirname(SCRIPT_DIR)
SFX_DIR = os.path.join(VIDEO_ROOT, "assets", "sfx")
os.makedirs(SFX_DIR, exist_ok=True)

import shutil
FFMPEG = (
    os.environ.get("FFMPEG_PATH")
    or shutil.which("ffmpeg")
    or next((p for p in [r"E:\Video\ffmpeg\bin\ffmpeg.exe", r"C:\ffmpeg\bin\ffmpeg.exe"] if os.path.exists(p)), "ffmpeg")
)

SR = 48000


def to_mp3(wav_path: str, mp3_path: str, bitrate: str = "192k"):
    subprocess.run(
        [FFMPEG, "-y", "-i", wav_path, "-codec:a", "libmp3lame", "-b:a", bitrate, mp3_path],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def midi_to_hz(m):
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))


def plucked_note(freq, dur, sr=SR, bright=0.35):
    """Soft nylon acoustic / kalimba-like plucked tone."""
    n = int(dur * sr)
    t = np.arange(n, dtype=np.float32) / sr
    # Fundamental + warm 2nd/3rd harmonics with fast harmonic decay
    env1 = np.exp(-3.2 * t) * (1.0 - np.exp(-260.0 * t))
    env2 = np.exp(-6.5 * t) * (1.0 - np.exp(-260.0 * t))
    env3 = np.exp(-10.5 * t) * (1.0 - np.exp(-260.0 * t))
    sig = (
        np.sin(2 * np.pi * freq * t) * env1
        + bright * 0.42 * np.sin(2 * np.pi * freq * 2.0 * t) * env2
        + bright * 0.16 * np.sin(2 * np.pi * freq * 3.0 * t) * env3
    )
    return sig


def warm_pad_chord(freqs, dur, sr=SR):
    n = int(dur * sr)
    t = np.arange(n, dtype=np.float32) / sr
    env = np.minimum(t / 0.35, 1.0) * np.minimum((dur - t) / 0.45, 1.0)
    env = np.clip(env, 0.0, 1.0)
    sig_l = np.zeros(n, dtype=np.float32)
    sig_r = np.zeros(n, dtype=np.float32)
    for i, f in enumerate(freqs):
        # Gentle stereo detune for airy Rhodes/pad warmth
        det = 0.0025 if i % 2 == 0 else -0.0025
        trem_l = 1.0 + 0.06 * np.sin(2 * np.pi * 0.45 * t + i)
        trem_r = 1.0 + 0.06 * np.sin(2 * np.pi * 0.45 * t + i + 0.9)
        sig_l += (np.sin(2 * np.pi * f * (1 + det) * t) + 0.18 * np.sin(2 * np.pi * f * 2 * t)) * trem_l
        sig_r += (np.sin(2 * np.pi * f * (1 - det) * t) + 0.18 * np.sin(2 * np.pi * f * 2 * t)) * trem_r
    norm = max(len(freqs), 1) * 1.4
    return (sig_l / norm) * env, (sig_r / norm) * env


def soft_shaker(dur=0.06, sr=SR, seed=0):
    rng = np.random.default_rng(seed)
    n = int(dur * sr)
    t = np.arange(n, dtype=np.float32) / sr
    noise = rng.standard_normal(n).astype(np.float32)
    # Simple high-pass via diff
    hp = np.diff(noise, prepend=0.0)
    env = np.exp(-55.0 * t) * (1.0 - np.exp(-400.0 * t))
    return hp * env * 0.09


def soft_kick(dur=0.18, sr=SR):
    n = int(dur * sr)
    t = np.arange(n, dtype=np.float32) / sr
    f = 48.0 + 82.0 * np.exp(-26.0 * t)
    phase = 2 * np.pi * np.cumsum(f) / sr
    env = np.exp(-15.0 * t) * (1.0 - np.exp(-450.0 * t))
    return np.sin(phase) * env * 0.22


def add_stereo(buf_l, buf_r, start_s, sig_l, sig_r=None, gain=1.0):
    if sig_r is None:
        sig_r = sig_l
    i0 = int(start_s * SR)
    if i0 >= len(buf_l):
        return
    n = min(len(sig_l), len(buf_l) - i0)
    buf_l[i0:i0 + n] += sig_l[:n] * gain
    buf_r[i0:i0 + n] += sig_r[:n] * gain


def generate_bgm(total_dur: float, out_mp3: str):
    bpm = 96.0
    beat = 60.0 / bpm          # 0.625s per beat
    bar = beat * 4.0           # 2.5s per bar
    n_samples = int(np.ceil(total_dur * SR))
    left = np.zeros(n_samples, dtype=np.float32)
    right = np.zeros(n_samples, dtype=np.float32)

    # Bright, uplifting educational progression (F major / D minor color):
    # Fmaj7 -> Cmaj7 -> Dm7 -> Bbmaj7 (gentle, warm, cheerful)
    chords = [
        ([53, 57, 60, 64], 41, [69, 72, 76, 72, 69, 65, 69, 72]),  # Fmaj7
        ([48, 55, 59, 64], 48, [72, 74, 76, 72, 67, 72, 74, 76]),  # Cmaj7
        ([50, 53, 57, 60], 50, [69, 72, 74, 72, 69, 65, 67, 69]),  # Dm7
        ([46, 53, 57, 62], 46, [70, 72, 74, 70, 65, 69, 70, 72]),  # Bbmaj7
    ]
    # Gentle rhythmic arpeggio variation every 8 bars
    kick_wav = soft_kick()
    n_bars = int(np.ceil(total_dur / bar)) + 1

    for b_idx in range(n_bars):
        t0 = b_idx * bar
        if t0 >= total_dur:
            break
        chord_midis, bass_midi, mel_pat = chords[b_idx % len(chords)]
        section = (b_idx // 8) % 3  # subtle arrangement variation

        # Warm electric piano / pad bed
        pad_freqs = [midi_to_hz(m) for m in chord_midis]
        pl, pr = warm_pad_chord(pad_freqs, bar + 0.15)
        add_stereo(left, right, t0, pl, pr, gain=0.22)

        # Gentle root bass pluck on beat 1 & beat 3
        bass1 = plucked_note(midi_to_hz(bass_midi), beat * 2.2, bright=0.1)
        add_stereo(left, right, t0, bass1, gain=0.26)
        bass2 = plucked_note(midi_to_hz(bass_midi), beat * 1.8, bright=0.08)
        add_stereo(left, right, t0 + 2 * beat, bass2, gain=0.18)

        # Acoustic nylon pluck / kalimba arpeggio (8th notes)
        for step in range(8):
            note_t = t0 + step * (beat * 0.5)
            # Light sparse feel in section 0, fuller in section 1-2
            if section == 0 and step in (3, 7):
                continue
            m = mel_pat[step]
            if section == 2 and step in (0, 4):
                m += 12  # gentle sparkly octave lift
            p_sig = plucked_note(midi_to_hz(m), beat * 1.15, bright=0.38 if step % 2 == 0 else 0.24)
            pan = 0.38 + 0.24 * np.sin(step * 0.8 + b_idx * 0.5)
            gain = 0.14 if step % 2 == 0 else 0.09
            add_stereo(left, right, note_t, p_sig * (1.0 - pan), p_sig * pan, gain=gain * 1.85)

        # Soft lo-fi acoustic pulse: very gentle kick & shaker
        if b_idx >= 2:  # let first 2 bars breathe softly
            add_stereo(left, right, t0, kick_wav, gain=0.30)
            add_stereo(left, right, t0 + 2.5 * beat, kick_wav, gain=0.18)
            for s_idx in range(4):
                sh = soft_shaker(seed=b_idx * 10 + s_idx)
                add_stereo(left, right, t0 + (s_idx + 0.5) * beat, sh * 0.7, sh * 1.0, gain=0.38)

    # Gentle stereo delay (single soft echo = acoustic room feel)
    delay_n = int(0.3125 * SR)  # dotted-feel 8th echo
    dl = np.zeros_like(left)
    dr = np.zeros_like(right)
    dl[delay_n:] = right[:-delay_n] * 0.18
    dr[delay_n:] = left[:-delay_n] * 0.18
    left += dl
    right += dr

    # Low-pass warmth smoothing (simple moving average 3-tap)
    kernel = np.array([0.2, 0.6, 0.2], dtype=np.float32)
    left = np.convolve(left, kernel, mode="same")
    right = np.convolve(right, kernel, mode="same")

    # Normalize cleanly to -3 dBFS before ducking/mixing
    peak = max(float(np.max(np.abs(left))), float(np.max(np.abs(right))), 1e-6)
    target = 0.70
    left = (left / peak) * target
    right = (right / peak) * target

    # Smooth fade-in (1.0s) and fade-out (4.0s)
    fi = min(int(1.0 * SR), n_samples)
    left[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)
    right[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)
    fo = min(int(4.0 * SR), n_samples)
    left[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)
    right[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)

    stereo = np.stack([left, right], axis=1)
    tmp_wav = os.path.join(SFX_DIR, "_bgm_lofi_raw.wav")
    sf.write(tmp_wav, stereo, SR, subtype="PCM_16")
    to_mp3(tmp_wav, out_mp3, bitrate="192k")
    os.remove(tmp_wav)
    print(f"[OK] Generated BGM: {out_mp3} ({total_dur:.2f}s, 96 BPM)")


def build_ducked_bgm(raw_mp3: str, timing_path: str, out_mp3: str):
    """Apply smooth auto-ducking envelope driven by exact VO intervals."""
    with open(timing_path, "r", encoding="utf-8") as f:
        meta = json.load(f)
    total_dur = float(meta["rootDuration"])
    lines = meta["lines"]

    # Decode raw mp3 back to wav via ffmpeg for sample-accurate envelope
    tmp_in = os.path.join(SFX_DIR, "_bgm_in.wav")
    subprocess.run(
        [FFMPEG, "-y", "-i", raw_mp3, "-ar", str(SR), "-ac", "2", tmp_in],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    data, sr = sf.read(tmp_in, dtype="float32")
    os.remove(tmp_in)

    n = int(np.ceil(total_dur * sr))
    if len(data) < n:
        pad = np.zeros((n - len(data), 2), dtype=np.float32)
        data = np.vstack([data, pad])
    else:
        data = data[:n]

    # Quiet during speech (~0.105 => ~ -19.5dB below raw -> ~ -25dB vs VO RMS)
    # Slightly warmer during pauses (~0.26 => ~ -11.7dB below raw)
    env_gain = np.full(n, 0.24, dtype=np.float32)
    for item in lines:
        s0 = max(0, int((item["start"] - 0.12) * sr))
        s1 = min(n, int((item["end"] + 0.15) * sr))
        env_gain[s0:s1] = 0.095

    # Smooth transitions with 0.28s Gaussian-like window
    win_len = int(0.28 * sr)
    win = np.hanning(win_len).astype(np.float32)
    win /= np.sum(win)
    # Downsample envelope by 400x for super fast smooth convolution
    step = 400
    small_env = env_gain[::step]
    small_win_len = max(3, win_len // step)
    sw = np.hanning(small_win_len).astype(np.float32)
    sw /= np.sum(sw)
    small_smooth = np.convolve(small_env, sw, mode="same")
    xs = np.linspace(0, 1, len(small_smooth))
    xfull = np.linspace(0, 1, n)
    smooth_env = np.interp(xfull, xs, small_smooth).astype(np.float32)

    # Guarantee crisp fade-in 0.8s & fade-out final 4.0s
    fi = min(int(0.8 * sr), n)
    smooth_env[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)
    fo = min(int(4.0 * sr), n)
    smooth_env[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)

    ducked = data * smooth_env[:, None]
    tmp_out = os.path.join(SFX_DIR, "_bgm_ducked.wav")
    sf.write(tmp_out, ducked, sr, subtype="PCM_16")
    to_mp3(tmp_out, out_mp3, bitrate="192k")
    os.remove(tmp_out)
    print(f"[OK] Generated ducked BGM: {out_mp3} ({total_dur:.2f}s)")


def generate_sfx():
    # 1. heartbeat_soft.mp3 (double lub-dub repeated 2 times = ~2.0s)
    dur = 2.1
    n = int(dur * SR)
    sig = np.zeros(n, dtype=np.float32)
    for base in (0.08, 1.08):
        # Lub (deeper)
        t1 = np.arange(int(0.22 * SR), dtype=np.float32) / SR
        f1 = 52.0 + 36.0 * np.exp(-22.0 * t1)
        lub = np.sin(2 * np.pi * np.cumsum(f1) / SR) * np.exp(-16.0 * t1) * (1 - np.exp(-140.0 * t1))
        # Dub (slightly higher & softer)
        t2 = np.arange(int(0.18 * SR), dtype=np.float32) / SR
        f2 = 66.0 + 32.0 * np.exp(-24.0 * t2)
        dub = np.sin(2 * np.pi * np.cumsum(f2) / SR) * np.exp(-20.0 * t2) * (1 - np.exp(-160.0 * t2))
        i1 = int(base * SR)
        sig[i1:i1 + len(lub)] += lub * 0.72
        i2 = int((base + 0.24) * SR)
        sig[i2:i2 + len(dub)] += dub * 0.50
    w1 = os.path.join(SFX_DIR, "_hb.wav")
    sf.write(w1, sig, SR, subtype="PCM_16")
    to_mp3(w1, os.path.join(SFX_DIR, "heartbeat_soft.mp3"), "160k")
    os.remove(w1)

    # 2. tap_soft.mp3 (gentle warm wooden marimba pop)
    t = np.arange(int(0.16 * SR), dtype=np.float32) / SR
    tap = (
        np.sin(2 * np.pi * 620.0 * t) * np.exp(-32.0 * t)
        + 0.35 * np.sin(2 * np.pi * 1240.0 * t) * np.exp(-52.0 * t)
    ) * (1 - np.exp(-500.0 * t)) * 0.55
    w2 = os.path.join(SFX_DIR, "_tap.wav")
    sf.write(w2, tap, SR, subtype="PCM_16")
    to_mp3(w2, os.path.join(SFX_DIR, "tap_soft.mp3"), "160k")
    os.remove(w2)

    # 3. ding_gentle.mp3 (warm sparkling educational chime, C6 + E6)
    t = np.arange(int(0.95 * SR), dtype=np.float32) / SR
    ding = (
        0.55 * np.sin(2 * np.pi * 1046.5 * t) * np.exp(-4.2 * t)
        + 0.30 * np.sin(2 * np.pi * 1318.5 * t) * np.exp(-5.0 * t)
        + 0.14 * np.sin(2 * np.pi * 2093.0 * t) * np.exp(-7.5 * t)
    ) * (1 - np.exp(-260.0 * t)) * 0.55
    w3 = os.path.join(SFX_DIR, "_ding.wav")
    sf.write(w3, ding, SR, subtype="PCM_16")
    to_mp3(w3, os.path.join(SFX_DIR, "ding_gentle.mp3"), "160k")
    os.remove(w3)
    print("[OK] Generated SFX: heartbeat_soft.mp3, tap_soft.mp3, ding_gentle.mp3")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "all"
    raw_bgm = os.path.join(SFX_DIR, "bgm_lofi_raw.mp3")
    ducked_bgm = os.path.join(SFX_DIR, "bgm_lofi_ducked.mp3")
    timing_json = os.path.join(VIDEO_ROOT, "assets", "vo", "timing.json")

    if mode in ("all", "sfx"):
        generate_sfx()
    if mode in ("all", "bgm"):
        dur = 210.0
        if os.path.exists(timing_json):
            with open(timing_json, "r", encoding="utf-8") as f:
                dur = float(json.load(f)["rootDuration"]) + 4.0
        generate_bgm(dur, raw_bgm)
    if mode in ("all", "duck"):
        if os.path.exists(timing_json) and os.path.exists(raw_bgm):
            build_ducked_bgm(raw_bgm, timing_json, ducked_bgm)
        else:
            print("[INFO] Skipping ducking (timing.json or bgm_lofi_raw.mp3 not ready yet).")
