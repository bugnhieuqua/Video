# -*- coding: utf-8 -*-
"""Clean chroma-green background removal & baseline normalization for the 7 áo dài teacher poses.
Keeps white áo dài & pastel blue silk pants crisp with zero green halo.
Usage: python scripts/remove-bg.py <src_path> <out_name.png> [...]
"""
import os
import sys
import numpy as np
from PIL import Image, ImageFilter

sys.stdout.reconfigure(encoding="utf-8")

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
VIDEO_ROOT = os.path.dirname(SCRIPT_DIR)
HOST_DIR = os.path.join(VIDEO_ROOT, "assets", "host")
os.makedirs(HOST_DIR, exist_ok=True)

CANVAS_W, CANVAS_H = 640, 760
FOOT_MARGIN = 18


def remove_green_chroma(img: Image.Image) -> Image.Image:
    rgba = np.array(img.convert("RGBA"), dtype=np.float32)
    r, g, b = rgba[..., 0], rgba[..., 1], rgba[..., 2]

    # Sample corners to estimate exact key green color
    h, w = r.shape
    samples = np.concatenate([
        rgba[0:10, 0:10, :3].reshape(-1, 3),
        rgba[0:10, w-10:w, :3].reshape(-1, 3),
        rgba[h-10:h, 0:10, :3].reshape(-1, 3),
        rgba[h-10:h, w-10:w, :3].reshape(-1, 3),
    ], axis=0)
    bg_rgb = np.median(samples, axis=0)
    br, bg_g, bb = bg_rgb

    # Compute greenness dominance + color distance to sampled background
    dist = np.sqrt((r - br) ** 2 + (g - bg_g) ** 2 + (b - bb) ** 2)
    green_excess = g - np.maximum(r, b)

    alpha_bg = np.clip((dist - 65.0) / 55.0, 0.0, 1.0)
    alpha_g = np.clip((40.0 - green_excess) / 40.0, 0.0, 1.0)
    is_greenish = (green_excess > 15.0) & (g > 105.0)
    alpha = np.where(is_greenish, np.minimum(alpha_bg, alpha_g), np.clip((dist - 40.0) / 40.0, 0.0, 1.0))

    # Because the teacher has ZERO green anywhere on her clothes/hair/skin/badge,
    # remove ALL enclosed chroma-green pockets (e.g. gaps between hair strands & neck) as well!
    hard_bg = (dist < 90.0) | ((green_excess > 35.0) & (g > 110.0))

    # Dilate mask slightly to soften anti-aliased edge & despill white áo dài / dark hair edge
    v_img = Image.fromarray((hard_bg.astype(np.uint8) * 255))
    near_bg = np.array(v_img.filter(ImageFilter.MaxFilter(5))) > 0

    out_a = np.where(hard_bg, 0.0, np.where(near_bg, alpha * 255.0, 255.0))

    # Aggressive green spill suppression on edge pixels (keeps dark brown hair & white áo dài spotless!)
    max_rb = np.maximum(r, b)
    spill = np.clip(g - max_rb, 0.0, 255.0)
    mask_despill = near_bg & (spill > 0)
    g_clean = np.where(mask_despill, max_rb, g)

    # Slight RGB cleanup on semi-transparent boundary pixels
    out = np.zeros_like(rgba, dtype=np.uint8)
    out[..., 0] = np.clip(r, 0, 255).astype(np.uint8)
    out[..., 1] = np.clip(g_clean, 0, 255).astype(np.uint8)
    out[..., 2] = np.clip(b, 0, 255).astype(np.uint8)
    out[..., 3] = np.clip(out_a, 0, 255).astype(np.uint8)

    result = Image.fromarray(out)
    a_arr = np.array(result.getchannel("A"))
    a_arr[a_arr < 24] = 0
    result.putalpha(Image.fromarray(a_arr))
    return result


def normalize_to_canvas(img: Image.Image) -> Image.Image:
    bbox = img.getbbox()
    if not bbox:
        return img.resize((CANVAS_W, CANVAS_H), Image.Resampling.LANCZOS)
    cropped = img.crop(bbox)
    cw, ch = cropped.size
    target_h = CANVAS_H - FOOT_MARGIN - 24
    target_w = CANVAS_W - 40
    scale = min(target_w / cw, target_h / ch)
    nw, nh = int(round(cw * scale)), int(round(ch * scale))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    px = (CANVAS_W - nw) // 2
    py = CANVAS_H - FOOT_MARGIN - nh
    canvas.paste(resized, (px, py), resized)
    return canvas


def process_one(src_path: str, out_name: str):
    img = Image.open(src_path)
    clean = remove_green_chroma(img)
    final = normalize_to_canvas(clean)
    out_path = os.path.join(HOST_DIR, out_name)
    final.save(out_path, "PNG", optimize=True)
    print(f"[OK] {out_name}: {final.size} ({os.path.getsize(out_path):,} bytes)")


if __name__ == "__main__":
    # Pairs of src out_name
    args = sys.argv[1:]
    if len(args) < 2 or len(args) % 2 != 0:
        print("Usage: python remove-bg.py <src1> <out1.png> [<src2> <out2.png> ...]")
        sys.exit(1)
    for i in range(0, len(args), 2):
        process_one(args[i], args[i + 1])
