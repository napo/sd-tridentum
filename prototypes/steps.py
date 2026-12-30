# Some sheets have front and back views whose feet do not move. Here a step is made from the standing pose: one leg up, then the other.
# Run once from the root of the repository, on sheets of 3 x 4 cells of 200 px in height.
import numpy as np
from PIL import Image
S = "docs/assets/sprites/people/"
def step(c, side, hip, up=9):
    out = c.copy(); h, w = c.shape[:2]; col = np.where(c[hip:, :, 3].max(0) > 90)[0]; mid = (col.min() + col.max()) // 2; xs = slice(0, mid) if side < 0 else slice(mid, w)
    leg = c[hip:, xs].copy(); n = leg.shape[0]; rows = np.clip(np.round(np.linspace(0, n - 1, n - up)).astype(int), 0, n - 1); short = leg[rows]; short[..., :3] = short[..., :3] * np.linspace(1, .72, n - up)[:, None, None] # shorter and a little darker: it is behind
    out[hip:, xs] = 0; out[hip:hip + n - up, xs] = short; return out
for name, rows, hip in (("direttrice", (0, 1), 112), ("libraio", (0,), 116)):
    im = Image.open(S + name + ".webp").convert("RGBA"); a = np.asarray(im).copy(); w = im.width // 3
    for r in rows:
        c = a[r * 200:r * 200 + 200, :w].copy(); a[r * 200:r * 200 + 200, w:2 * w] = step(c, -1, hip); a[r * 200:r * 200 + 200, 2 * w:] = step(c, 1, hip)
    Image.fromarray(a).save(S + name + ".webp", lossless=True)
