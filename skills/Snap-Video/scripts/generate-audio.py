# -*- coding: utf-8 -*-
"""Build sample-accurate master_audio.mp3 (48kHz stereo) for the CodeSnap Manim video:
- Crisp mechanical keyboard ASMR clicks driven by exact typing_events.json timestamps
- Enter key thump, whoosh zoom transitions, render-done ping, king_chime chord
- Soft modern dark-synth/lo-fi background bed that ducks gently under SFX & chimes
100% deterministic (seeded / index-driven, no unseeded random).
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


def make_mech_click(pitch_scale=1.0, seed=0):
    """Tactile warm mechanical switch 'thock' sound."""
    rng = np.random.default_rng(100 + seed)
    dur = 0.055
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    # Tiny crisp transient noise burst (keycap tap)
    noise = rng.standard_normal(n).astype(np.float32)
    click = np.diff(noise, prepend=0.0) * np.exp(-260.0 * t) * 0.42
    # Warm plastic housing body resonance
    f_body = 240.0 * pitch_scale
    body = np.sin(2 * np.pi * f_body * t) * np.exp(-105.0 * t) * 0.38
    f_hi = 1650.0 * pitch_scale
    snap = np.sin(2 * np.pi * f_hi * t) * np.exp(-320.0 * t) * 0.16
    env_att = 1.0 - np.exp(-900.0 * t)
    return (click + body + snap) * env_att * 0.55


def make_enter_key():
    rng = np.random.default_rng(999)
    dur = 0.095
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    click = np.diff(noise, prepend=0.0) * np.exp(-180.0 * t) * 0.45
    thump = np.sin(2 * np.pi * (170.0 + 70.0 * np.exp(-40.0 * t)) * t) * np.exp(-62.0 * t) * 0.65
    return (click + thump) * (1.0 - np.exp(-800.0 * t)) * 0.72


def make_whoosh(dur=0.42):
    rng = np.random.default_rng(321)
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    # Soft band-shaped envelope
    k = np.hanning(35).astype(np.float32)
    k /= np.sum(k)
    smooth = np.convolve(noise, k, mode="same")
    env = np.sin(np.pi * (t / dur)) ** 1.8
    return smooth * env * 0.85


def make_render_done():
    dur = 0.65
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    sig = np.zeros(n, dtype=np.float32)
    for start_s, freq in ((0.0, 587.33), (0.09, 880.0)):
        i0 = int(start_s * SR)
        lt = t[: n - i0]
        note = (np.sin(2 * np.pi * freq * lt) + 0.25 * np.sin(2 * np.pi * freq * 2 * lt)) * np.exp(-6.5 * lt)
        sig[i0:] += note * (1.0 - np.exp(-320.0 * lt)) * 0.34
    return sig


def make_king_chime():
    """Warm triumphant royal chord (D major add9) when 'CHÀO MỪNG NHÀ VUA TRỞ LẠI!' appears."""
    dur = 2.6
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    freqs = [293.66, 369.99, 440.0, 587.33, 659.25]  # D4 F#4 A4 D5 E5
    sig_l = np.zeros(n, dtype=np.float32)
    sig_r = np.zeros(n, dtype=np.float32)
    for idx, f in enumerate(freqs):
        delay = idx * 0.035
        i0 = int(delay * SR)
        lt = t[: n - i0]
        tone = (
            np.sin(2 * np.pi * f * lt) * 0.72
            + np.sin(2 * np.pi * f * 2 * lt) * 0.22 * np.exp(-3.0 * lt)
            + np.sin(2 * np.pi * f * 3 * lt) * 0.08 * np.exp(-4.5 * lt)
        )
        env = np.exp(-1.55 * lt) * (1.0 - np.exp(-120.0 * lt))
        pan = 0.25 + 0.5 * (idx / max(len(freqs) - 1, 1))
        sig_l[i0:] += tone * env * (1.0 - pan) * 0.28
        sig_r[i0:] += tone * env * pan * 0.28
    return sig_l, sig_r


def make_bg_bed(total_dur, reveal_at):
    """Sleek subtle coding synth/lo-fi bed (D minor -> F -> C -> G -> royal D major swell at reveal)."""
    bpm = 104.0
    beat = 60.0 / bpm
    bar = beat * 4.0
    n = int(np.ceil(total_dur * SR))
    l = np.zeros(n, dtype=np.float32)
    r = np.zeros(n, dtype=np.float32)

    minor_prog = [
        [146.83, 220.0, 261.63, 329.63],  # Dm7
        [174.61, 220.0, 261.63, 329.63],  # Fmaj7
        [130.81, 196.0, 246.94, 293.66],  # Cmaj9
        [196.00, 246.94, 293.66, 392.0],  # G
    ]
    major_chord = [146.83, 220.0, 293.66, 369.99]  # D major

    n_bars = int(np.ceil(total_dur / bar)) + 1
    for bi in range(n_bars):
        t0 = bi * bar
        if t0 >= total_dur:
            break
        freqs = major_chord if t0 >= reveal_at - 0.5 else minor_prog[bi % len(minor_prog)]
        blen = min(int((bar + 0.2) * SR), n - int(t0 * SR))
        lt = np.arange(blen, dtype=np.float32) / SR
        env = np.minimum(lt / 0.28, 1.0) * np.minimum((bar + 0.2 - lt) / 0.32, 1.0)
        env = np.clip(env, 0.0, 1.0)
        pl = np.zeros(blen, dtype=np.float32)
        pr = np.zeros(blen, dtype=np.float32)
        for j, f in enumerate(freqs):
            det = 0.002 if j % 2 == 0 else -0.002
            pl += np.sin(2 * np.pi * f * (1 + det) * lt) * 0.22
            pr += np.sin(2 * np.pi * f * (1 - det) * lt) * 0.22
        gain = 0.22 if t0 < reveal_at - 0.5 else 0.30
        i0 = int(t0 * SR)
        l[i0:i0 + blen] += pl * env * gain
        r[i0:i0 + blen] += pr * env * gain

        # Very soft pulse pluck on beats 1, 2.5, 4
        for step in (0.0, 1.5, 3.0):
            ps = int((t0 + step * beat) * SR)
            if ps >= n:
                continue
            pdur = int(0.32 * SR)
            pn = min(pdur, n - ps)
            pt = np.arange(pn, dtype=np.float32) / SR
            pf = freqs[2 if step == 1.5 else 0] * 2.0
            pluck = np.sin(2 * np.pi * pf * pt) * np.exp(-11.0 * pt) * (1 - np.exp(-260.0 * pt)) * 0.045
            l[ps:ps + pn] += pluck * 0.9
            r[ps:ps + pn] += pluck * 1.1

    # Gentle fade in & out
    fi = min(int(0.6 * SR), n)
    fo = min(int(1.6 * SR), n)
    l[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)
    r[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)
    l[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)
    r[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)
    return l, r


def add_mono(buf_l, buf_r, t_s, sig, gain=1.0, pan=0.5):
    i0 = int(t_s * SR)
    if i0 < 0 or i0 >= len(buf_l):
        return
    n = min(len(sig), len(buf_l) - i0)
    buf_l[i0:i0 + n] += sig[:n] * gain * (1.0 - pan * 0.4)
    buf_r[i0:i0 + n] += sig[:n] * gain * (0.6 + pan * 0.4)


def main():
    ev_path = os.path.join(VIDEO_ROOT, "assets", "typing_events.json")
    with open(ev_path, "r", encoding="utf-8") as f:
        ev = json.load(f)

    total_dur = float(ev["rootDuration"])
    n = int(np.ceil(total_dur * SR))
    reveal_at = float(ev["revealAt"])

    left, right = make_bg_bed(total_dur, reveal_at)

    # Pre-build 6 distinct mechanical key clacks
    clicks = [make_mech_click(pitch_scale=0.92 + (i * 0.04), seed=i) for i in range(6)]
    enter_sig = make_enter_key()
    whoosh_sig = make_whoosh(0.42)
    done_sig = make_render_done()
    kl, kr = make_king_chime()

    # Exact keystrokes
    for idx, item in enumerate(ev["keys"]):
        t_s = float(item["t"])
        kind = item["kind"]
        if kind == "enter":
            add_mono(left, right, t_s, enter_sig, gain=0.68, pan=0.5)
        elif kind == "space":
            add_mono(left, right, t_s, clicks[0], gain=0.45, pan=0.5)
        else:
            pan = 0.25 + ((idx * 17) % 10) * 0.05
            add_mono(left, right, t_s, clicks[idx % len(clicks)], gain=0.52, pan=pan)

    # Transitions & royal reveal chime
    for wt in ev.get("whooshes", []):
        add_mono(left, right, float(wt), whoosh_sig, gain=0.32, pan=0.5)

    if ev.get("renderDoneAt") is not None:
        add_mono(left, right, float(ev["renderDoneAt"]), done_sig, gain=0.75, pan=0.5)

    i0 = int(reveal_at * SR)
    kn = min(len(kl), n - i0)
    if kn > 0:
        left[i0:i0 + kn] += kl[:kn] * 0.95
        right[i0:i0 + kn] += kr[:kn] * 0.95

    # Soft limiter / peak normalize to -1.5 dBFS
    peak = max(float(np.max(np.abs(left))), float(np.max(np.abs(right))), 1e-6)
    target = 0.84
    if peak > target:
        left *= target / peak
        right *= target / peak

    stereo = np.stack([left, right], axis=1)
    tmp_wav = os.path.join(SFX_DIR, "_master.wav")
    out_mp3 = os.path.join(SFX_DIR, "master_audio.mp3")
    sf.write(tmp_wav, stereo, SR, subtype="PCM_16")
    subprocess.run(
        [FFMPEG, "-y", "-i", tmp_wav, "-codec:a", "libmp3lame", "-b:a", "192k", out_mp3],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    os.remove(tmp_wav)
    print(f"[OK] Built master_audio.mp3 ({total_dur:.2f}s, {len(ev['keys'])} keystrokes, reveal@{reveal_at:.2f}s)")


if __name__ == "__main__":
    main()
