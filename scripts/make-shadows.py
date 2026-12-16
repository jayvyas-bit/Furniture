"""Bakes a floor shadow per cut-out product photo.

Each place where the piece touches down (a "foot": a column whose lowest point
is close to the lowest point nearby) gets a tight contact shadow right under it
plus a wider soft pool pushed slightly down and right. Because every foot is
placed at its own height, a 3/4 view where the far legs sit higher than the near
ones still gets shadows under each leg, never floating in air. Output keeps the photo's width and
adds PAD of extra height at the bottom, so it can sit behind the photo.
Run: python3 scripts/make-shadows.py
"""
import glob, os
import numpy as np
from PIL import Image, ImageFilter

PAD = 0.2
COL = (38, 26, 16)

def blur(a, r):
    return np.asarray(Image.fromarray((a * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(r)), dtype="float32") / 255

for f in sorted(glob.glob("public/products/*.webp")):
    im = Image.open(f).convert("RGBA")
    w, h = im.size
    a = np.asarray(im.getchannel("A"), dtype="float32") / 255
    H = int(h * (1 + PAD))
    ys = np.arange(H, dtype="float32")[:, None]

    solid = a > 0.5
    has = solid.any(0)
    b = np.where(has, h - 1 - np.argmax(solid[::-1], axis=0), 0).astype("float32")
    k = 7
    b = np.convolve(np.pad(b, k, mode="edge"), np.ones(2 * k + 1) / (2 * k + 1), mode="same")[k:-k]
    win = int(w * 0.12)
    pad = np.pad(np.where(has, b, 0), win)
    nb = np.max([pad[i : i + w] for i in range(0, 2 * win + 1, 2)], axis=0)
    # thickness of the solid run standing on that lowest point: legs and feet are
    # tall, a table top's underside edge is not
    run = np.zeros(w, dtype="float32")
    for x in range(w):
        if has[x]:
            col = solid[: int(b[x]) + 1, x][::-1]
            run[x] = np.argmin(col) if not col.all() else len(col)
    foot = (has & (b >= nb - 0.05 * h) & (run > 0.2 * h)).astype("float32")
    # soften foot edges so a leg's shadow tapers instead of ending in a cliff
    foot = np.convolve(np.pad(foot, 6, mode="edge"), np.ones(13) / 13, mode="same")[6:-6]
    foot = np.clip(foot * 1.6, 0, 1)
    fl, ft = b[None, :], foot[None, :]

    con = np.exp(-(((ys - (fl + 0.004 * h)) / (0.012 * h + 1)) ** 2)) * ft
    con = blur(con, 1.5 + h * 0.003) * 0.8
    amb = np.exp(-(((ys - (fl + 0.022 * h)) / (0.04 * h)) ** 2)) * ft
    amb = np.roll(amb, int(w * 0.012), axis=1)
    amb = blur(amb, 8 + h * 0.012) * 0.42
    m = np.clip(1 - (1 - con) * (1 - amb), 0, 1)
    # fade out near the side edges so a blur cut off by the canvas never shows a hard line
    ramp = np.clip(np.minimum(np.arange(w), w - 1 - np.arange(w)) / (w * 0.04), 0, 1)
    m = m * ramp[None, :]
    out = np.zeros((H, w, 4), dtype="uint8")
    out[..., 0], out[..., 1], out[..., 2] = COL
    out[..., 3] = (m * 255).astype("uint8")
    name = os.path.basename(f)
    Image.fromarray(out).save(f"public/products/shadows/{name}", quality=90, method=6)
    print(name, w, H)
