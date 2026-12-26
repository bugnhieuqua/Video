# BRIEF — python-tong-ab

- **Slug**: `python-tong-ab`
- **Style**: `/Snap-Video` (dark CodeSnap window `#141517`, backdrop `#AAB6C3`, emerald strings `#37D6B0`)
- **Resolution / FPS**: `1920×1080` (`16:9`), `30fps`, `18.67s`
- **Channel**: `THANG DAI IT` (synced from `.env` via `sync-channel.mjs`)
- **Topic**: Typing Python code (`src/tong.py`) to input `a`, `b`, compute `tong = a + b`, run `python tong.py` in Terminal with `a = 15, b = 27`, and display `Tổng của 15 + 27 = 42`.
- **Key QA Rules Verified**:
  - Line number `1` only at `t = 0.0s`; subsequent line numbers appear only on Enter.
  - Clean stdout result pill (`Tổng của 15 + 27 = 42`) without piped `input()` prompt bleed.
  - `hyperframes@0.7.58 check`: `0 error(s), 0 warning(s)`, Contrast `381/381 WCAG AA`.
  - Delivered: `E:\Video\Videos\python-tong-ab.mp4` (`1,878,182` bytes).
