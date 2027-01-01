"""Corrections asked by the author on 1 January 2027, by script, no new drawing:
the bus with black seats and white walls; the scarf of MAIA as an object (from the yellow scarf of March, other colours);
the white left between the locks of hair of the Strozzere."""
import glob
import numpy as np
from PIL import Image
from scipy import ndimage as N
A = "docs/assets/"

def bus():
    p = A + "plates/bus-interior.webp"; m = Image.open(p).convert("RGBA"); a = np.array(m); f = a[..., :3].astype(float); H, W = a.shape[:2]
    hsv = np.array(m.convert("RGB").convert("HSV")).astype(int); h, s = hsv[..., 0] * 360 / 255, hsv[..., 1]; lum = f.mean(2)
    Y, X = np.mgrid[:H, :W]; x, y = X * 1600 / W, Y * 900 / H
    seat = ((x > 508) & (x < 1034) & (y > 408) & (y < 815)) | ((x < 158) & (y > 430) & (y < 800)) | ((x > 168) & (x < 262) & (y > 436) & (y < 486))
    green = (h > 52) & (h < 170) & (s > 70); blue = (h > 195) & (h < 262) & (s > 95) & (lum > 30)
    # seats: black cloth that still shows its folds
    k = seat & (green | blue); base = np.where(green, 62 + (lum - 140) * .08, lum * .55)
    for c, t in enumerate((1.0, 1.0, 1.1)): f[..., c] = np.where(k, np.clip(base * .62 * t + 10, 14, 74), f[..., c])
    k2 = seat & ~k & (s > 60) & (lum > 84)
    for c in range(3): f[..., c] = np.where(k2, np.clip(lum * .3, 14, 60), f[..., c])
    # walls: white, with the shade of the white already there
    k = ~seat & (green | ((x > 1170) & (x < 1245) & (y > 655) & (y < 775) & (s > 45))); v = 205 + (lum - 140) * .12
    for c, t in enumerate((1.0, .99, 1.03)): f[..., c] = np.where(k, np.clip(v * t, 150, 236), f[..., c])
    a[..., :3] = f.astype("uint8"); Image.fromarray(a).save(p, quality=90, method=6)

def scarf():
    m = Image.open(A + "sprites/chapter-4/scarf.webp").convert("RGBA"); a = np.array(m); l = a[..., :3].astype(float).mean(2) / 255
    R = [(0, (42, 16, 36)), (.22, (88, 20, 48)), (.45, (179, 40, 72)), (.62, (216, 56, 90)), (.85, (255, 139, 152)), (1, (255, 200, 205))]
    for c in range(3): a[..., c] = np.interp(l, [r[0] for r in R], [r[1][c] for r in R])
    Image.fromarray(a).save(A + "sprites/chapter-2/scarf-maia.webp", lossless=True)

def hair(p):
    """White paper of the first picture, seen through the hair or between the broom and the leg: a flat white patch that touches dark or golden pixels, never the cloth alone."""
    a = np.array(Image.open(p).convert("RGBA")); f = a[..., :3].astype(int); op = a[..., 3] > 0; mn, mx, lum = f.min(2), f.max(2), f.mean(2)
    l, n = N.label(op & (mn > 214) & (mx - mn < 22)); kill = np.zeros(op.shape, bool); strong = (lum < 120) | ((f[..., 0] - f[..., 2]) > 70)
    for i in range(1, n + 1):
        b = l == i; c = b.sum()
        if c < 3 or c > 900 or f[b].mean() < 228: continue
        ring = N.binary_dilation(b, iterations=3) & ~b; edge = strong | ~op
        if edge[ring].mean() > .6: kill |= b
    near = op & (mn > 140) & (mx - mn < 70)
    for _ in range(2): kill |= N.binary_dilation(kill) & near
    if kill.sum(): a[..., 3] = np.where(kill, 0, a[..., 3]); Image.fromarray(a).save(p, lossless=True)
    return int(kill.sum())

if __name__ == "__main__":
    bus(); scarf()
    for p in sorted(glob.glob(A + "sprites/people/stro*.webp")): print(p[-12:], hair(p))
